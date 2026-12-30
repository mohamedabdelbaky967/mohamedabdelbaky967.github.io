/* Mora — brand identity section */
(function () {
  var SEC_ID = "mora-section", STYLE_ID = "mora-style", BASE = "/assets/";
  var COPY = {
    ar: {
      eyebrow: "تصميم",
      heading: "هوية Mora — علامة عناية بالبشرة",
      lead: "مشروع كامل من الصفر: لوجو وألوان وخطوط، وأربع منتجات على لابل بمواصفات البراندات العالمية — قائمة المكوّنات (INCI)، رمز PAO 12M، رقم التشغيلة، والوزن الصافي — مع تصوير وبوستات جاهزة للنشر.",
      sub1: "التصوير",
      sub2: "بوستات جاهزة للنشر",
      sub3: "الإعلان",
      filmTitle: "إعلان Mora — واقي الشمس",
      filmDetail: "إعلان 15 ثانية: المنتج والصوت والمونتاج، جاهز للنشر.",
      note: "براند تجريبي معمول للعرض: الهوية واللابل والتصوير والبوستات كلها من الصفر."
    },
    en: {
      eyebrow: "Design",
      heading: "Mora — a skincare brand identity",
      lead: "A full project from scratch: logo, colours and type, and four products with labels that carry international-brand specs — INCI list, PAO 12M, batch number and net weight — plus photography and ready-to-post designs.",
      sub1: "Photography",
      sub2: "Ready-to-post designs",
      sub3: "The ad film",
      filmTitle: "Mora ad — SPF 50",
      filmDetail: "A 15-second ad: the product, the sound and the edit, ready to post.",
      note: "A self-initiated concept brand made as a design sample: identity, labels, photography and posts, all from scratch."
    }
  };
  var MOCKUPS = [
    { src: "mora-mockup-01-dew-cream.jpg", title: "Dew Cream", ar: "كريم الترطيب اليومي", en: "Daily moisturiser" },
    { src: "mora-mockup-02-night-balm.jpg", title: "Night Balm", ar: "بلسم الليل", en: "Night balm" },
    { src: "mora-mockup-03-spf50.jpg", title: "SPF 50", ar: "واقي شمس يومي خفيف", en: "Lightweight daily SPF" },
    { src: "mora-mockup-04-cleansing-gel.jpg", title: "Cleansing Gel", ar: "جل تنظيف", en: "Cleansing gel" },
    { src: "mora-mockup-05-collection.jpg", title: "Collection", ar: "المجموعة كاملة — أربع منتجات", en: "The collection — four products" },
    { src: "mora-mockup-06-in-hand.jpg", title: "In hand", ar: "المنتج في اليد", en: "In hand" }
  ];
  var POSTS = [
    { src: "mora-post-01-hero.jpg", title: "Instagram · 1080×1080", ar: "بوست المقدمة — الهيدلاين الرئيسي", en: "Hero post — the brand headline" },
    { src: "mora-post-02-label.jpg", title: "Instagram · 1080×1080", ar: "بوست اللابل — كل حاجة مكتوبة على اللابل", en: "Label post — everything on the label" },
    { src: "mora-post-03-collection.jpg", title: "Instagram · 1080×1080", ar: "بوست المجموعة — أربع منتجات، روتين واحد", en: "Collection post — four products, one routine" },
    { src: "mora-post-04-spf.jpg", title: "Facebook · 1080×1350", ar: "بوست فيسبوك — واقي الشمس", en: "Facebook post — SPF 50" },
    { src: "mora-post-05-brand.jpg", title: "Facebook · 1080×1350", ar: "بوست فيسبوك — الهوية والألوان", en: "Facebook post — identity and palette" },
    { src: "mora-post-06-story.jpg", title: "Story · 1080×1920", ar: "ستوري — Dew Cream في اليد", en: "Story — Dew Cream in hand" }
  ];
  var CSS = [
    "#mora-section .mora-sub{margin:26px 0 14px;font-size:15px;font-weight:600;color:var(--ds-ink)}",
    "#mora-section .mora-gallery{columns:3;column-gap:16px;margin:0}",
    "#mora-section .mora-gallery .pf3-site{max-width:none;break-inside:avoid;-webkit-column-break-inside:avoid;margin:0 0 16px}",
    "#mora-section .mora-posts{columns:4}",
    "#mora-section .mora-posts .pf3-site-title{font-size:13px}",
    "#mora-section .mora-posts .pf3-site-detail{font-size:12.5px;line-height:1.6}",
    "#mora-section .mora-film{max-width:340px;margin:0}",
    "#mora-section .mora-film .pf3-site-shot{background:#000}",
    "#mora-section .mora-film video{display:block;width:100%;height:auto;aspect-ratio:9/16;object-fit:cover;background:#000}",
    "@media (max-width:820px){#mora-section .mora-gallery{columns:2;column-gap:12px}#mora-section .mora-gallery .pf3-site{margin-bottom:12px}#mora-section .mora-posts{columns:2}}",
    "@media (max-width:340px){#mora-section .mora-gallery{columns:1}}"
  ].join("");

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function card(item, lang) {
    var art = el("article", "pf3-site");
    var shot = el("div", "pf3-site-shot");
    var img = document.createElement("img");
    img.src = BASE + item.src;
    img.alt = item.title + " — Mora";
    img.loading = "lazy";
    img.decoding = "async";
    shot.appendChild(img);
    art.appendChild(shot);
    art.appendChild(el("h3", "pf3-site-title", item.title));
    art.appendChild(el("p", "pf3-site-detail", item[lang] || ""));
    return art;
  }
  function film(lang, t) {
    var art = el("article", "pf3-site mora-film");
    var shot = el("div", "pf3-site-shot");
    var v = document.createElement("video");
    v.src = BASE + "mora-spf-ad.mp4";
    v.poster = BASE + "mora-spf-ad.jpg";
    v.controls = true;
    v.playsInline = true;
    v.preload = "metadata";
    v.setAttribute("playsinline", "");
    shot.appendChild(v);
    art.appendChild(shot);
    art.appendChild(el("h3", "pf3-site-title", t.filmTitle));
    art.appendChild(el("p", "pf3-site-detail", t.filmDetail));
    return art;
  }
  function render(lang) {
    var t = COPY[lang] || COPY.ar;
    var sec = el("section", "ds-group");
    sec.id = SEC_ID;
    sec.dataset.lang = lang;
    sec.appendChild(el("p", "ds-eyebrow", t.eyebrow));
    sec.appendChild(el("h2", "ds-heading", t.heading));
    sec.appendChild(el("p", "ds-p", t.lead));
    sec.appendChild(el("h3", "mora-sub", t.sub1));
    var grid = el("div", "mora-gallery");
    MOCKUPS.forEach(function (m) { grid.appendChild(card(m, lang)); });
    sec.appendChild(grid);
    sec.appendChild(el("h3", "mora-sub", t.sub2));
    var posts = el("div", "mora-gallery mora-posts");
    POSTS.forEach(function (p) { posts.appendChild(card(p, lang)); });
    sec.appendChild(posts);
    sec.appendChild(el("h3", "mora-sub", t.sub3));
    sec.appendChild(film(lang, t));
    sec.appendChild(el("p", "ds-p pf3-note", t.note));
    return sec;
  }
  function ensureStyle() {
    var old = document.getElementById(STYLE_ID);
    if (old) old.parentNode.removeChild(old);
    var s = document.createElement("style");
    s.id = STYLE_ID;
    s.textContent = CSS;
    document.head.appendChild(s);
  }
  function mount() {
    var container = document.querySelector(".ds-container");
    if (!container) return false;
    var lang = document.documentElement.lang === "en" ? "en" : "ar";
    var old = document.getElementById(SEC_ID);
    if (old) old.parentNode.removeChild(old);
    ensureStyle();
    var node = render(lang);
    var target = anchorTarget(container);
    if (target) container.insertBefore(node, target);
    else container.appendChild(node);
    return true;
  }
  function anchorTarget(container) {
    var span = document.getElementById("pf3-services");
    if (span && span.parentElement === container) return span;
    var group = document.querySelector(".pf3-services");
    var wrap = group ? group.closest(".ds-group") : null;
    if (wrap && wrap.parentElement && wrap.parentElement.classList.contains("pf3-reveal")) wrap = wrap.parentElement;
    return wrap && wrap.parentElement === container ? wrap : null;
  }

  function place() {
    var container = document.querySelector(".ds-container");
    var sec = document.getElementById(SEC_ID);
    if (!container) return;
    if (!sec) { mount(); return; }
    var target = anchorTarget(container);
    if (target && target.previousElementSibling !== sec) {
      container.insertBefore(sec, target);
    }
  }
  var tries = 0;
  function ready() { if (mount()) { place(); return; } if (++tries < 40) setTimeout(ready, 120); }
  function start() {
    ready();
    try {
      new MutationObserver(function () {
        var sec = document.getElementById(SEC_ID);
        if (!document.querySelector(".ds-container")) return;
        if (!sec) { mount(); return; }
        var lang = document.documentElement.lang === "en" ? "en" : "ar";
        if (sec.dataset.lang !== lang) { mount(); return; }
        place();
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
