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


  /* ---------- section one: the bio and the services ---------- */
  /* ---------- copy for the pieces added here, per language ---------- */
  var PF3_COPY = {
    ar: {
      bioLabel: 'نبذة عني',
      bio: 'أنا محمد عبد الباقي، أعمل في إنتاج الفيديوهات الإعلانية والموشن جرافيك، وأصمم المواقع الإلكترونية والعروض التقديمية.',
      whyLabel: 'لماذا تختارنا؟',
      why: 'أفكار جديدة، تنفيذ متقن، وتسليم في الموعد.',
      offerLabel: 'الخدمات',
      services: [
        'فيديوهات إعلانية',
        'فيديوهات منتجات',
        'مواقع',
        'تصميم',
        'صفحات فيسبوك',
        'بريزنتيشنات'
      ],
      siteBlurb: 'نموذج متجر إلكتروني كامل: أقسام ومنتجات وصفحة للبائع.',
      videosLabel: 'فيديوهات',
      videosTitle: 'فيديوهات',
      videosAria: 'فيديوهات',
      adLabel: 'إعلان منتج'
    },
    en: {
      bioLabel: 'About me',
      bio: "I'm Mohamed Abdelbaky. I produce ad videos and motion graphics, and design presentations and websites.",
      whyLabel: 'Why choose us?',
      why: 'New ideas, clean execution, delivered on time.',
      offerLabel: 'Services',
      services: [
        'Ad videos',
        'Product videos',
        'Websites',
        'Design',
        'Facebook pages',
        'Presentations'
      ],
      siteBlurb: 'A sample online store: sections, products and a page for the seller.',
      videosLabel: 'Videos',
      videosTitle: 'Videos',
      videosAria: 'Videos',
      adLabel: 'Product ad'
    }
  };
  var pf3LangNow = null;

  function pf3Lang() {
    var l = '';
    try { l = localStorage.getItem('pf3-lang') || ''; } catch (e) {}
    if (!l) l = document.documentElement.getAttribute('lang') || 'ar';
    return l.indexOf('en') === 0 ? 'en' : 'ar';
  }

  function pf3Copy() { return PF3_COPY[pf3Lang()]; }

  /* the second blurb under the mockup repeated the lead sentence, so it goes */
  function applySitesCopy() {
    var sites = document.querySelector('.pf3-sites');
    if (!sites) return false;
    var host = sites.closest ? (sites.closest('section') || sites) : sites;
    var els = host.querySelectorAll('p, span, div, small, em, figcaption');
    var hit = false;
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.children.length) continue;
      var t = el.textContent || '';
      if (el.getAttribute('data-pf3-blurb') === '1' || /للصيدليات|pharmacies|أقسام ومنتجات وصفحة للبائع|sections, products and a page for the seller/i.test(t)) {
        el.setAttribute('data-pf3-blurb', '1');
        el.hidden = true;
        el.style.display = 'none';
        hit = true;
      }
    }
    return hit;
  }

  function applyLang() {
    pf3LangNow = pf3Lang();
    root.setAttribute('data-pf3-lang', pf3LangNow);
    var c = pf3Copy();
    var bio = document.querySelector('.pf3-bio');
    if (bio) {
      var label = bio.querySelector('.pf3-bio-label');
      var text = bio.querySelector('.pf3-bio-text');
      if (label) label.textContent = c.bioLabel;
      if (text) text.textContent = c.bio;
    }
    var why = document.querySelector('.pf3-why');
    if (why) {
      var wl = why.querySelector('.pf3-why-label');
      var wt = why.querySelector('.pf3-why-text');
      if (wl) wl.textContent = c.whyLabel;
      if (wt) wt.textContent = c.why;
    }
    var offer = document.querySelector('.pf3-offer');
    if (offer) {
      offer.setAttribute('aria-label', c.offerLabel);
      var items = offer.querySelectorAll('li');
      for (var i = 0; i < items.length; i++) {
        if (c.services[i] && items[i].textContent !== c.services[i]) items[i].textContent = c.services[i];
      }
    }
    var head = document.querySelector('.pf3-reels-head');
    if (head) {
      var eb = head.querySelector('.pf3-reels-eyebrow');
      var ti = head.querySelector('.pf3-reels-title');
      if (eb) eb.textContent = c.videosLabel;
      if (ti) ti.textContent = c.videosTitle;
    }
    var sec = document.querySelector('.pf3-reels-sec');
    if (sec) sec.setAttribute('aria-label', c.videosAria);
    var ad = document.querySelector('.pf3-reel-ad span');
    if (ad) ad.textContent = c.adLabel;
    applySitesCopy();
  }

  function setupHeroExtras() {
    var copy = document.querySelector('.pf3-hero-copy');
    if (!copy) return false;
    var c = pf3Copy();

    var bio = copy.querySelector('.pf3-bio');
    if (!bio) {
      bio = document.createElement('div');
      bio.className = 'pf3-bio';
      bio.innerHTML =
        '<p class="pf3-bio-label">' + c.bioLabel + '</p>' +
        '<p class="pf3-bio-text">' + c.bio + '</p>';
      copy.appendChild(bio);
    }

    if (!copy.querySelector('.pf3-why')) {
      var why = document.createElement('div');
      why.className = 'pf3-why';
      why.innerHTML =
        '<p class="pf3-why-label">' + c.whyLabel + '</p>' +
        '<p class="pf3-why-text">' + c.why + '</p>';
      if (bio.nextSibling) copy.insertBefore(why, bio.nextSibling);
      else copy.appendChild(why);
    }

    if (!copy.querySelector('.pf3-offer')) {
      var offer = document.createElement('ul');
      offer.className = 'pf3-offer';
      offer.setAttribute('aria-label', c.offerLabel);
      c.services.forEach(function (t) {
        var li = document.createElement('li');
        li.textContent = t;
        offer.appendChild(li);
      });
      copy.appendChild(offer);
    }

    applyLang();
    pf3LangNow = pf3Lang();
    return true;
  }

  /* ---------- the videos: their own section, running ---------- */
  function setupReels() {
    var host = document.querySelector('.ds-container');
    if (!host) return false;
    var hero = host.querySelector('.pf3-hero');
    var ring = host.querySelector('.pf3-ring');
    if (!hero || !ring) return false;
    var cards = ring.querySelectorAll('.pf3-ring-card');
    if (!cards.length) return false;

    var old = host.querySelector('.pf3-reels-sec');
    if (old && old.getAttribute('data-pf3v') === '3') return true;
    if (old) old.remove();

    var rc0 = pf3Copy();
    var sec = document.createElement('section');
    sec.className = 'pf3-reels-sec';
    sec.setAttribute('data-pf3v', '3');
    sec.setAttribute('aria-label', rc0.videosAria);

    var head = document.createElement('div');
    head.className = 'pf3-reels-head';
    var rc = pf3Copy();
    head.innerHTML = '<p class="pf3-reels-eyebrow">' + rc.videosLabel + '</p><h2 class="pf3-reels-title">' + rc.videosTitle + '</h2>';

    var track = document.createElement('div');
    track.className = 'pf3-reels-track';

    function adCard() {
      var ad = document.createElement('div');
      ad.className = 'pf3-reel-ad';
      ad.innerHTML = '<video src="/assets/mora-spf-ad.mp4" poster="/assets/mora-spf-ad.jpg" muted loop playsinline preload="metadata" aria-label="Mora product ad"></video><span>' + pf3Copy().adLabel + '</span>';
      return ad;
    }

    function reelCard(i) {
      var src = cards[i].querySelector('img');
      var titleEl = cards[i].querySelector('.pf3-ring-title');
      var btn = document.createElement('div');
      btn.className = 'pf3-reel-card';
      btn.setAttribute('role', 'button');
      btn.setAttribute('tabindex', '0');
      btn.setAttribute('aria-label', cards[i].getAttribute('aria-label') || 'شغّل الفيديو');
      btn.innerHTML =
        '<img src="' + (src ? src.getAttribute('src') : '') + '" alt="" loading="eager" decoding="sync">' +
        '<span>' + (titleEl ? titleEl.textContent : '') + '</span>';
      function open() {
        /* the ring rotates to the tapped card first and only opens it on the
           next tap, and the hero can re-render and detach the nodes captured
           at setup - so re-query the live cards and keep tapping until the
           player is up */
        var tries = 0;
        function attempt() {
          if (document.querySelector('.pf3-featured')) return;
          var live = document.querySelectorAll('.pf3-ring-card');
          var target = live[i] || cards[i];
          if (!target) return;
          target.click();
          if (++tries < 8) setTimeout(attempt, 320);
        }
        attempt();
      }
      btn.addEventListener('click', open);
      btn.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); open(); }
      });
      return btn;
    }

    for (var pass = 0; pass < 2; pass++) {
      track.appendChild(adCard());
      for (var i = 0; i < cards.length; i++) track.appendChild(reelCard(i));
    }

    var wrap = document.createElement('div');
    wrap.className = 'pf3-reels';
    wrap.appendChild(track);
    sec.appendChild(head);
    sec.appendChild(wrap);
    hero.parentNode.insertBefore(sec, hero.nextSibling);

    var v = sec.querySelector('video');
    if (v && 'IntersectionObserver' in window) {
      var vo = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            v.preload = 'auto';
            var pr = v.play();
            if (pr && pr.catch) pr.catch(function () {});
          } else {
            v.pause();
          }
        });
      }, { threshold: 0.15 });
      vo.observe(v);
    }
    return true;
  }

  /* ---------- the Watch Time card becomes a laptop and a phone ---------- */
  function setupSiteMock() {
    var shots = document.querySelectorAll('.pf3-sites .pf3-site-shot');
    var target = null;
    for (var i = 0; i < shots.length; i++) {
      var img = shots[i].querySelector('img');
      var src = img && img.getAttribute('src');
      if (src && src.indexOf('site-watchtime') > -1) { target = shots[i]; break; }
    }
    if (!target) return false;
    if (target.getAttribute('data-pf3-mock') === '1') return true;
    target.setAttribute('data-pf3-mock', '1');
    target.className += ' pf3-shot-mock';
    var art = target.closest ? target.closest('.pf3-site') : null;
    if (art) art.className += ' pf3-site-mock';
    var wrap = target.closest ? target.closest('.pf3-sites') : null;
    if (wrap) wrap.className += ' pf3-sites-mock';
    target.innerHTML =
      '<div class="pf3-devices">' +
        '<div class="pf3-laptop">' +
          '<div class="pf3-laptop-screen">' +
            '<img src="/assets/watchtime-store-laptop.jpg" alt="متجر Watch Time على اللاب توب" loading="lazy" decoding="async">' +
          '</div>' +
          '<div class="pf3-laptop-base"></div>' +
        '</div>' +
        '<div class="pf3-phone">' +
          '<div class="pf3-phone-body">' +
            '<img src="/assets/watchtime-store-phone.jpg" alt="متجر Watch Time على الموبايل" loading="lazy" decoding="async">' +
          '</div>' +
        '</div>' +
      '</div>';
    applySitesCopy();
    return true;
  }

  var bitsTries = 0;
  var bitsTimer = 0;
  function mountBits() {
    var a = setupHeroExtras();
    var b = setupReels();
    var c = setupSiteMock();
    if (a && b && c) { watchBits(); return; }
    if (bitsTries++ > 90) return;
    setTimeout(mountBits, 80);
  }
  function watchBits() {
    var host = document.querySelector('.ds-container');
    if (!host || host.getAttribute('data-pf3-bits') === '1') return;
    host.setAttribute('data-pf3-bits', '1');
    var guard = new MutationObserver(function () {
      clearTimeout(bitsTimer);
      bitsTimer = setTimeout(function () {
        setupHeroExtras();
        setupReels();
        setupSiteMock();
        if (pf3Lang() !== pf3LangNow) applyLang();
      }, 160);
    });
    guard.observe(host, { childList: true, subtree: true });
  }
  mountBits();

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

/* ---------- round seven: formal register across the page ---------- */
(function () {
  var FORMAL = {
    ar: [
      ['كلمني على واتساب', 'تواصل معنا'],
      ['فيديوهات عملتها', 'فيديوهات'],
      ['مواقع عملتها', 'مواقع'],
      ['اللي بعمله', 'ما أقدمه'],
      ['إزاي بنمشي', 'كيف نعمل'],
      ['طريقة الشغل', 'طريقة العمل'],
      ['تحب شغل زي ده لمحلك؟', 'هل ترغب في عمل مشابه لمشروعك؟'],
      ['ابعتلي رسالة على واتساب، وقولي نوع المحل والشغل اللي محتاجه.', 'أرسل رسالة على واتساب، وأخبرني بنوع النشاط والعمل المطلوب.'],
      ['ابعتلي على واتساب وأنا أرد عليك بالسعر', 'راسلني على واتساب وسأرد عليك بالسعر'],
      ['السعر بيتحدد على واتساب حسب نوع الشغل وعدد الفيديوهات.', 'يُحدد السعر على واتساب حسب نوع العمل وعدد الفيديوهات.'],
      ['الفيديوهات دي نماذج تجريبية للعرض، والاتفاق على التفاصيل بيحصل على واتساب.', 'هذه الفيديوهات نماذج تجريبية للعرض، والاتفاق على التفاصيل يتم عبر واتساب.'],
      ['موقع لصيدليتك: المنتجات والخدمات والتواصل في صفحة واحدة.', 'موقع لمشروعك: المنتجات والخدمات والتواصل في صفحة واحدة.'],
      ['المنتج وأنواعه بشكل يشد من أول ثانية.', 'المنتج وأنواعه بشكل يجذب المشاهد من الثانية الأولى.'],
      ['فيديوهات مدرسين', 'فيديوهات تعليمية'],
      ['فيديوهات شرح للمدرسين والكورسات، بالعربي أو بأي لغة.', 'فيديوهات شرح للمعلمين والدورات، بالعربية أو بأي لغة.'],
      ['عمل مجسمات', 'تصميم مجسمات'],
      ['مجسمات للعرض والشرح، معمولة بإيدي ومطبوعة 3D.', 'مجسمات للعرض والشرح، مصممة يدويًا ومطبوعة 3D.'],
      ['سكريبتات', 'نصوص الفيديو'],
      ['سكريبت للفيديو: الفكرة والكلام والتسلسل، جاهز للتصوير.', 'نص الفيديو: الفكرة والكلام والتسلسل، جاهز للتصوير.'],
      ['مودريتور صفحات', 'إدارة صفحات'],
      ['إدارة صفحات فيسبوك وانستجرام وتيك توك: محتوى وجدول نشر ومتابعة يومية.', 'إدارة صفحات فيسبوك وإنستغرام وتيك توك: محتوى وجدول نشر ومتابعة يومية.'],
      ['تبعتلي على واتساب', 'ترسل لي على واتساب'],
      ['تقولي نوع الشغل اللي محتاجه.', 'وتخبرني بنوع العمل المطلوب.'],
      ['الشكل والمدة بنحددهم قبل ما أبدأ.', 'نحدد الشكل والمدة قبل البدء.'],
      ['تستلم الشغل، ولك جولتين تعديل.', 'تستلم العمل، ولك جولتان للتعديل.'],
      ['سبعة نماذج قدامك، اسحب بصباعك ودوس على أي فيديو يتشغّل.', 'سبعة نماذج أمامك، اسحب بإصبعك واضغط على أي فيديو لتشغيله.'],
      ['نموذج متجر لساعات وأطقم محافظ، معمول للعرض: الأقسام والمنتجات وصفحة للبائع. ديمو للعرض مش متجر شغال، ومش بيستقبل أوردرات حقيقية.', 'نموذج متجر لساعات وأطقم محافظ، معروض للاستعراض: الأقسام والمنتجات وصفحة للبائع. نسخة تجريبية وليست متجرًا فعليًا، ولا تستقبل طلبات حقيقية.'],
      ['مشروع كامل من الصفر: لوجو وألوان وخطوط، وأربع منتجات على لابل بمواصفات البراندات العالمية — قائمة المكوّنات (INCI)، رمز PAO 12M، رقم التشغيلة، والوزن الصافي — مع تصوير وبوستات جاهزة للنشر.', 'مشروع كامل من الصفر: شعار وألوان وخطوط، وأربعة منتجات بملصقات وفق مواصفات العلامات العالمية — قائمة المكوّنات (INCI)، رمز PAO 12M، رقم التشغيلة، والوزن الصافي — مع تصوير ومنشورات جاهزة للنشر.'],
      ['بوستات جاهزة للنشر', 'منشورات جاهزة للنشر'],
      ['بوست المقدمة — الهيدلاين الرئيسي', 'منشور المقدمة — العنوان الرئيسي'],
      ['بوست اللابل — كل حاجة مكتوبة على اللابل', 'منشور الملصق — كل المعلومات مكتوبة على الملصق'],
      ['بوست المجموعة — أربع منتجات، روتين واحد', 'منشور المجموعة — أربعة منتجات، روتين واحد'],
      ['بوست فيسبوك — واقي الشمس', 'منشور فيسبوك — واقي الشمس'],
      ['بوست فيسبوك — الهوية والألوان', 'منشور فيسبوك — الهوية والألوان'],
      ['أول سلايدتين من كل عرض، بالحركة والانتقال زي الملف نفسه، من غير صوت.', 'أول شريحتين من كل عرض، بالحركة والانتقال كما في الملف نفسه، بدون صوت.'],
      ['عرض متحرك · أول سلايدتين', 'عرض متحرك · أول شريحتين']
    ],
    en: [
      ['Message me on WhatsApp', 'Get in touch'],
      ['Videos I made', 'Videos'],
      ['Sites I made', 'Sites']
    ]
  };
  var norm = function (s) { return s.replace(/\s+/g, ' ').trim(); };
  var map = {};
  function lang() {
    var l = '';
    try { l = localStorage.getItem('pf3-lang') || ''; } catch (e) {}
    if (!l) l = document.documentElement.getAttribute('lang') || 'ar';
    return l.indexOf('en') === 0 ? 'en' : 'ar';
  }
  function build() {
    map = {};
    var list = FORMAL[lang()] || [];
    for (var i = 0; i < list.length; i++) map[norm(list[i][0])] = list[i][1];
  }
  var skip = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, CODE: 1, PRE: 1, TITLE: 1 };
  function walk(node) {
    var kids = node.childNodes;
    for (var i = 0; i < kids.length; i++) {
      var n = kids[i];
      if (n.nodeType === 3) {
        var t = n.nodeValue;
        if (t && /\S/.test(t)) {
          var hit = map[norm(t)];
          if (hit) n.nodeValue = hit;
        }
      } else if (n.nodeType === 1 && !skip[n.tagName]) {
        walk(n);
      }
    }
  }
  var busy = false;
  function run() {
    if (busy) return;
    busy = true;
    build();
    try { if (document.body) walk(document.body); } catch (e) {}
    busy = false;
  }
  run();
  window.addEventListener('load', run);
  try {
    new MutationObserver(function () { run(); }).observe(document.body, { childList: true, subtree: true, characterData: true });
  } catch (e) {}
  setTimeout(run, 400);
  setTimeout(run, 1400);
  setTimeout(run, 3000);
})();

/* the sample player is rendered inside the hero, so lift it above the page */
(function () {
  if (document.getElementById('pf3-featured-fix')) return;
  var st = document.createElement('style');
  st.id = 'pf3-featured-fix';
  st.textContent =
    '.pf3-hero{position:relative;z-index:2000}' +
    '.pf3-featured{position:fixed;inset:0;z-index:10;border-radius:0;padding:16px;background:#0a080cf2}';
  document.head.appendChild(st);
})();
