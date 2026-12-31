/* ============================================================
   polish layer: motion wiring
   Pairs with /assets/polish.css. Safe by design: every hidden
   state is applied by this file, so if it never runs the page
   renders exactly as before.
   ============================================================ */
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)');

  var CONTAINERS = '.pf3-services, .pf3-steps, .pf3-sites, .pf3-pres, .mora-gallery, .pf3-terms';
  var progressEl = null;
  var io = null;

  if (!('IntersectionObserver' in window)) return;

  function onScreen(el, ratio) {
    var r = el.getBoundingClientRect();
    return r.top < window.innerHeight * (ratio || 0.95);
  }

  io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      if (el.classList.contains('pf3-item-container')) {
        el.classList.add('pf3-in-items');
      } else {
        el.classList.add('is-in');
      }
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

  function markHero() {
    var hero = document.querySelector('.pf3-hero');
    if (!hero || hero.classList.contains('is-in')) return;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        hero.classList.add('is-in');
      });
    });
  }

  function setupItems() {
    var list = document.querySelectorAll(CONTAINERS);
    Array.prototype.forEach.call(list, function (box) {
      if (box.dataset.pf3Ready === '1') return;
      box.dataset.pf3Ready = '1';
      var kids = Array.prototype.slice.call(box.children);
      kids.forEach(function (kid, i) {
        kid.classList.add('pf3-item');
        kid.style.setProperty('--pf3-d', Math.min(i * 70, 480) + 'ms');
      });
      box.classList.add('pf3-item-container');
      if (onScreen(box)) {
        box.classList.add('pf3-in-items');
      } else {
        io.observe(box);
      }
    });
  }

  function setupSections() {
    var list = document.querySelectorAll('section.ds-group');
    Array.prototype.forEach.call(list, function (sec) {
      if (sec.dataset.pf3Ready === '1') return;
      sec.dataset.pf3Ready = '1';
      if (sec.closest('.pf3-reveal')) return;
      if (onScreen(sec)) {
        sec.classList.add('pf3-fade-sec', 'is-in');
      } else {
        sec.classList.add('pf3-fade-sec');
        io.observe(sec);
      }
    });
  }

  function setupTilt() {
    var hero = document.querySelector('.pf3-hero');
    if (!hero || hero.dataset.pf3Tilt === '1') return;
    hero.dataset.pf3Tilt = '1';
    var frame = 0;
    var px = 0;
    var py = 0;
    hero.addEventListener('pointermove', function (ev) {
      if (ev.pointerType && ev.pointerType !== 'mouse') return;
      var r = hero.getBoundingClientRect();
      if (!r.width || !r.height) return;
      px = ((ev.clientX - r.left) / r.width) * 2 - 1;
      py = ((ev.clientY - r.top) / r.height) * 2 - 1;
      if (frame) return;
      frame = requestAnimationFrame(function () {
        frame = 0;
        hero.style.setProperty('--pf3-px', px.toFixed(3));
        hero.style.setProperty('--pf3-py', py.toFixed(3));
      });
    }, { passive: true });
    hero.addEventListener('pointerleave', function () {
      hero.style.setProperty('--pf3-px', '0');
      hero.style.setProperty('--pf3-py', '0');
    });
  }

  function setupSpotlight() {
    Array.prototype.forEach.call(document.querySelectorAll('.pf3-services, .pf3-steps'), function (box) {
      if (box.dataset.pf3Spot === '1') return;
      box.dataset.pf3Spot = '1';
      var card = null;
      var pending = 0;
      box.addEventListener('pointermove', function (ev) {
        if (ev.pointerType && ev.pointerType !== 'mouse') return;
        var target = ev.target.closest ? ev.target.closest('.pf3-service-inner, .pf3-step') : null;
        if (!target) return;
        card = target;
        if (pending) return;
        pending = requestAnimationFrame(function () {
          pending = 0;
          var r = card.getBoundingClientRect();
          if (!r.width || !r.height) return;
          card.style.setProperty('--pf3-mx', (((ev.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
          card.style.setProperty('--pf3-my', (((ev.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
        });
      }, { passive: true });
    });
  }

  function setupMagnet() {
    Array.prototype.forEach.call(document.querySelectorAll('.pf3-btn'), function (btn) {
      if (btn.dataset.pf3Mag === '1') return;
      btn.dataset.pf3Mag = '1';
      var frame = 0;
      btn.addEventListener('pointermove', function (ev) {
        if (ev.pointerType && ev.pointerType !== 'mouse') return;
        var r = btn.getBoundingClientRect();
        var dx = ((ev.clientX - r.left) / r.width - .5) * 2;
        var dy = ((ev.clientY - r.top) / r.height - .5) * 2;
        if (frame) return;
        frame = requestAnimationFrame(function () {
          frame = 0;
          btn.style.setProperty('--pf3-bx', (dx * 3).toFixed(2) + 'px');
          btn.style.setProperty('--pf3-by', (dy * 2).toFixed(2) + 'px');
        });
      }, { passive: true });
      btn.addEventListener('pointerleave', function () {
        btn.style.setProperty('--pf3-bx', '0px');
        btn.style.setProperty('--pf3-by', '0px');
      });
    });
  }

  function setupProgress() {
    if (!progressEl || !progressEl.isConnected) {
      progressEl = document.createElement('div');
      progressEl.className = 'pf3-progress';
      progressEl.setAttribute('aria-hidden', 'true');
      document.body.appendChild(progressEl);
    }
    paint();
  }

  var paintFrame = 0;
  function paint() {
    if (!progressEl) return;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? window.scrollY / max : 0;
    progressEl.style.setProperty('--pf3-p', Math.max(0, Math.min(1, p)).toFixed(4));
  }
  function onScroll() {
    if (paintFrame) return;
    paintFrame = requestAnimationFrame(function () {
      paintFrame = 0;
      paint();
    });
  }

  function setup() {
    if (!document.querySelector('.ds-container')) return false;
    markHero();
    setupItems();
    setupSections();
    setupTilt();
    setupSpotlight();
    setupMagnet();
    return true;
  }

  var mo = null;
  function watch() {
    var host = document.querySelector('.ds-container');
    if (!host || mo) return;
    mo = new MutationObserver(function () {
      clearTimeout(watch.timer);
      watch.timer = setTimeout(setup, 140);
    });
    mo.observe(host, { childList: true, subtree: true });
  }

  function boot() {
    if (reduce.matches) return;
    root.classList.add('pf3-motion');
    setupProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    var tries = 0;
    (function attempt() {
      if (setup()) {
        watch();
        onScroll();
        return;
      }
      if (tries++ > 40) {
        /* the app never mounted: drop the motion gate so nothing stays hidden */
        root.classList.remove('pf3-motion');
        if (progressEl) progressEl.remove();
        return;
      }
      setTimeout(attempt, 80);
    })();
  }

  reduce.addEventListener('change', function (ev) {
    if (ev.matches) {
      root.classList.remove('pf3-motion');
      if (progressEl) progressEl.remove();
    } else if (!root.classList.contains('pf3-motion')) {
      boot();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
