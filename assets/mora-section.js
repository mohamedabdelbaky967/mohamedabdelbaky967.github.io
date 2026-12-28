/* Mora — brand identity section (added to the portfolio page) */
(function () {
  var SEC_ID = "mora-section";
  var STYLE_ID = "mora-style";
  var BASE = "/assets/";

  var COPY = {
    ar: {
      eyebrow: "تصميم",
      heading: "هوية Mora — علامة عناية بالبشرة",
      lead: "مشروع كامل من الصفر: لوجو وألوان وخطوط، وأربع منتجات على لابل بمواصفات البراندات العالمية — قائمة المكوّنات (INCI)، رمز PAO 12M، رقم التشغيلة، والوزن الصافي — مع تصوير وبوستات جاهزة للنشر.",
      sub1: "التصوير",
      sub2: "بوستات جاهزة للنشر",
      note: "براند تجريبي معمول للعرض: الهوية واللابل والتصوير والبوستات كلها من الصفر."
    },
    en: {
      eyebrow: "Design",
      heading: "Mora — a skincare brand identity",
      lead: "A full project from scratch: logo, colours and type, and four products with labels that carry international-brand specs — INCI list, PAO 12M, batch number and net weight — plus photography and ready-to-post designs.",
      sub1: "Photography",
      sub2: "Ready-to-post designs",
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
    { src: "mora-post-01-hero.jpg", title: "Instagram · 1080×1080", ar: "بوست المقدمة — \"Barrier repair, all day.\"", en: "Hero post — \"Barrier repair, all day.\"" },
    { src: "mora-post-02-label.jpg", title: "Instagram · 1080×1080", ar: "بوست اللابل — كل حاجة مكتوبة على اللابل", en: "Label post — everything on the label" },
    { src: "mora-post-03-collection.jpg", title: "Instagram · 1080×1080", ar: "بوست المجموعة — أربع منتجات، روتين واحد", en: "Collection post — four products, one routine" },
    { src: "mora-post-04-spf.jpg", title: "Facebook · 1080×1350", ar: "بوست فيسبوك — واقي الشمس", en: "Facebook post — SPF 50" }
  ];

  var CSS = [
    "#mora-section .mora-sub{margin:26px 0 12px;font-size:15px;font-weight:600;color:var(--ds-ink)}",
    "#mora-section .mora-posts{grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:20px}",
    "#mora-section .mora-posts .pf3-site{max-width:none}",
    "#mora-section .mora-posts .pf3-site-title{font-size:13.5px}",
    "#mora-section .mora-posts .pf3-site-detail{font-size:12.5px}"
  ].join("");

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function card(item, lang, sizes) {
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
    var detail = item[lang];
    if (sizes) detail = detail + " · " + sizes;
    art.appendChild(el("p", "pf3-site-detail", detail));
    return art;
  }

  function sizes(item) {
    var map = {
      "mora-mockup-01-dew-cream.jpg": "1254×1254",
      "mora-mockup-02-night-balm.jpg": "1254×1254",
      "mora-mockup-03-spf50.jpg": "1254×1254",
      "mora-mockup-04-cleansing-gel.jpg": "1254×1254",
      "mora-mockup-05-collection.jpg": "1536×1024",
      "mora-mockup-06-in-hand.jpg": "1122×1402"
    };
    return map[item.src] || "";
  }

  function render(lang) {
    var t = COPY[lang] || COPY.ar;
    var sec = el("section", "ds-group");
    sec.id = SEC_ID;
    sec.appendChild(el("p", "ds-eyebrow", t.eyebrow));
    sec.appendChild(el("h2", "ds-heading", t.heading));
    sec.appendChild(el("p", "ds-p", t.lead));

    sec.appendChild(el("h3", "mora-sub", t.sub1));
    var grid = el("div", "pf3-sites");
    MOCKUPS.forEach(function (m) { grid.appendChild(card(m, lang, sizes(m))); });
    sec.appendChild(grid);

    sec.appendChild(el("h3", "mora-sub", t.sub2));
    var posts = el("div", "pf3-sites mora-posts");
    POSTS.forEach(function (p) { posts.appendChild(card(p, lang, "")); });
    sec.appendChild(posts);

    sec.appendChild(el("p", "ds-p pf3-note", t.note));
    return sec;
  }

  function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;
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
    var anchor = document.querySelector(".pf3-services");
    var wrap = anchor ? anchor.closest(".ds-group") : null;
    if (wrap && wrap.parentElement && wrap.parentElement.classList.contains("pf3-reveal")) wrap = wrap.parentElement;
    var node = render(lang);
    if (wrap && wrap.parentElement === container) container.insertBefore(node, wrap);
    else container.appendChild(node);
    return true;
  }

  var tries = 0;
  function ready() {
    if (mount()) return;
    if (++tries < 40) setTimeout(ready, 120);
  }

  function start() {
    ready();
    try {
      new MutationObserver(function () {
        var lang = document.documentElement.lang === "en" ? "en" : "ar";
        var sec = document.getElementById(SEC_ID);
        var container = document.querySelector(".ds-container");
        if (!container) return;
        if (!sec) { mount(); return; }
        if (sec.dataset.lang !== lang) { sec.dataset.lang = lang; mount(); }
      }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    } catch (e) {}
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
