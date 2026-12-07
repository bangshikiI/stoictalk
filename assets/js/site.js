/* StoicTalk site script: shared header/footer, theme, product rendering,
   Payhip buy links with campaign tracking, optional analytics.
   You normally never need to edit this file. Edit products.js, content.js and config.js instead. */
(function () {
  "use strict";
  var S = window.SITE || {}, P = window.PRODUCTS || [], C = window.CATEGORIES || {};
  var body = document.body, ROOT = body.dataset.root || "", PAGE = body.dataset.page || "";
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var money = function (n) { return "$" + n; };
  var pname = function (p) { return p.shortName || p.name; };
  var pageUrl = function (p) { return ROOT + "products/" + p.slug + ".html"; };
  var store = { get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} } };
  var keep = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

  /* ---------- campaign tracking (UTM) ----------
     If someone arrives from a link like ?utm_source=threads&utm_campaign=dec-week1,
     those tags are remembered for the visit and passed on to Payhip. */
  (function captureUtm() {
    var q = new URLSearchParams(location.search), found = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_content"].forEach(function (k) { if (q.get(k)) found[k] = q.get(k); });
    if (Object.keys(found).length) store.set("st-utm", JSON.stringify(found));
  })();
  function buyUrl(p, placement) {
    var u;
    try { u = new URL(p.payhip); } catch (e) { return p.payhip; }
    var saved = {}; try { saved = JSON.parse(store.get("st-utm") || "{}"); } catch (e) {}
    var tags = Object.assign({ utm_source: "stoictalk-site", utm_medium: "website", utm_campaign: p.slug, utm_content: placement || "button" }, saved);
    Object.keys(tags).forEach(function (k) { u.searchParams.set(k, tags[k]); });
    return u.toString();
  }
  function buyBtn(p, label, placement, cls) {
    return '<a class="btn buy ' + (cls || "") + '" href="' + esc(buyUrl(p, placement)) + '" data-buy="' + p.slug + '" data-price="' + p.price + '" rel="noopener">' + esc(label || "Buy on Payhip, " + money(p.price)) + "</a>";
  }

  /* ---------- analytics (off until IDs are set and the visitor agrees) ---------- */
  function track(name, params) {
    if (window.gtag) window.gtag("event", name, params || {});
    if (window.fbq) {
      var map = { view_item: "ViewContent", begin_checkout: "InitiateCheckout" };
      if (map[name]) window.fbq("track", map[name], { content_ids: [params && params.item_id], value: params && params.value, currency: "USD" });
    }
  }
  function loadAnalytics() {
    if (S.ga4Id) {
      var g = document.createElement("script"); g.async = true; g.src = "https://www.googletagmanager.com/gtag/js?id=" + S.ga4Id; document.head.appendChild(g);
      window.dataLayer = window.dataLayer || []; window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date()); window.gtag("config", S.ga4Id);
    }
    if (S.metaPixelId) {
      /* Meta's standard Pixel loader */
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
      window.fbq("init", S.metaPixelId); window.fbq("track", "PageView");
    }
    if (PAGE === "product") { var p = current(); if (p) track("view_item", { item_id: p.slug, item_name: p.name, value: p.price, currency: "USD" }); }
  }
  function consent() {
    if (!S.ga4Id && !S.metaPixelId) return;
    var choice = keep.get("st-consent");
    if (choice === "yes") return loadAnalytics();
    if (choice === "no") return;
    var d = document.createElement("div"); d.className = "consent"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Cookie choice");
    d.innerHTML = "<p style='margin:0'>StoicTalk uses analytics cookies to see which pages and products people find useful. Nothing is shared until you agree.</p><div class='cta'><button class='btn sm solid' data-c='yes'>Allow analytics</button><button class='btn sm' data-c='no'>No thanks</button></div>";
    d.addEventListener("click", function (e) { var c = e.target.getAttribute("data-c"); if (!c) return; keep.set("st-consent", c); d.remove(); if (c === "yes") loadAnalytics(); });
    body.appendChild(d);
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-buy]");
    if (a) track("begin_checkout", { item_id: a.dataset.buy, value: Number(a.dataset.price), currency: "USD" });
  });

  /* ---------- shared header and footer ---------- */
  function nav() {
    var items = [["index.html", "Home", "home"], ["products.html", "Products", "products"], ["about.html", "About", "about"], ["faq.html", "FAQ", "faq"]];
    var links = items.map(function (i) { return '<a class="nl" href="' + ROOT + i[0] + '"' + (PAGE === i[2] || (PAGE === "product" && i[2] === "products") ? ' aria-current="page"' : "") + ">" + i[1] + "</a>"; }).join("");
    var pre = S.preview ? '<div class="preview-note">Preview build. Turn this bar off in config.js before launch.</div>' : "";
    $("#nav").outerHTML = pre + '<a class="skip" href="#main">Skip to content</a><nav class="nav" aria-label="Main"><div class="wrap"><a class="logo" href="' + ROOT + 'index.html" aria-label="StoicTalk home">StoicTalk<span>.</span></a><div class="links" id="links">' + links +
      '<button class="tog" id="tog" aria-label="Switch light or dark mode"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg></button>' +
      '<button class="tog menu-btn" id="menu" aria-label="Open menu" aria-expanded="false"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div></div></nav>';
    $("#tog").addEventListener("click", function () { var t = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = t; keep.set("stoictalk-theme", t); });
    $("#menu").addEventListener("click", function () { var l = $("#links"), o = l.classList.toggle("open"); this.setAttribute("aria-expanded", o); this.setAttribute("aria-label", o ? "Close menu" : "Open menu"); });
  }
  function foot() {
    var socials = (S.social || []).filter(function (s) { return s.url; }).map(function (s) { return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + "</a></li>"; }).join("");
    var prods = P.map(function (p) { return '<li><a href="' + pageUrl(p) + '">' + esc(pname(p)) + "</a></li>"; }).join("");
    var mail = S.email ? '<li><a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a></li>" : "";
    $("#foot").outerHTML = '<footer class="foot"><div class="wrap"><div class="foot-grid"><div><a class="logo" href="' + ROOT + 'index.html">StoicTalk<span>.</span></a><p style="margin-top:12px;max-width:300px">' + esc(S.tagline) + ' Checkout and delivery by Payhip.</p></div>' +
      "<div><h4>Products</h4><ul>" + prods + "</ul></div>" +
      '<div><h4>Help</h4><ul><li><a href="' + ROOT + 'faq.html">FAQ</a></li><li><a href="' + ROOT + 'about.html">About</a></li>' + mail + "</ul></div>" +
      (socials ? "<div><h4>Follow</h4><ul>" + socials + "</ul></div>" : "") + "</div>" +
      '<div class="base"><span>© ' + new Date().getFullYear() + " StoicTalk</span><span>Courses teach skills; results depend on your own work.</span></div></div></footer>";
  }

  /* ---------- building blocks ---------- */
  /* cover(p, {lg, href, cls, extra}): a product cover, as an image if one is set, else typographic */
  function cover(p, o) {
    o = o || {};
    var lg = o.lg, tag = o.href ? "a" : "div", src = lg ? (p.imageTall || p.image) : p.image;
    var attrs = ' class="cover' + (src ? " img" : "") + (lg ? " lg" : "") + (o.cls ? " " + o.cls : "") + '" style="--c:' + p.color + '"' +
      (o.href ? ' href="' + o.href + '"' + (o.label ? ' aria-label="' + esc(p.name) + '"' : ' tabindex="-1" aria-hidden="true"') : (src ? "" : ' aria-hidden="true"'));
    var inner;
    if (src) inner = '<img src="' + ROOT + esc(src) + '" alt="' + (o.href && !o.label ? "" : esc(p.name) + " cover") + '" loading="' + (lg ? "eager" : "lazy") + '">';
    else {
      var bits = p.facts && p.facts[0] ? p.facts[0][1] + " " + p.facts[0][0].toLowerCase() : "";
      inner = '<span class="mark">StoicTalk.</span><span class="ct">' + esc(pname(p)) + '</span><span class="cb"><span>' + esc(bits) + "</span><span>" + money(p.price) + "</span></span>";
    }
    return "<" + tag + attrs + ">" + inner + (o.extra || "") + "</" + tag + ">";
  }
  function row(p) {
    var facts = (p.facts || []).slice(0, 3).filter(function (f) { return f[1] !== "CONFIRM"; }).map(function (f) { return "<span>" + esc(f[1]) + " " + esc(f[0].toLowerCase()) + "</span>"; }).join("");
    return '<article class="row">' + cover(p, { href: pageUrl(p) }) + '<div><h3><a href="' + pageUrl(p) + '">' + esc(p.name) + "</a></h3><p>" + esc(p.short) + '</p><div class="facts">' + facts + '</div></div><div class="side"><span class="price num">' + money(p.price) + '</span><div class="actions"><a class="btn sm" href="' + pageUrl(p) + '">View details</a>' + buyBtn(p, "Buy", "catalog", "sm") + "</div></div></article>";
  }
  function card(p, placement) {
    var href = pageUrl(p);
    var c = cover(p, { href: href, extra: p.comingSoon ? '<span class="soon">Coming soon</span>' : "" });
    var action = p.comingSoon ? '<span class="mute" style="font-size:14px">Coming soon</span>' : buyBtn(p, "Buy", placement || "card", "sm");
    return '<article class="card">' + c + '<h3><a href="' + href + '">' + esc(p.name) + "</a></h3><p>" + esc(p.short) + '</p><div class="foot-row"><span class="price num">' + money(p.price) + '</span><div class="cta"><a class="btn sm" href="' + href + '">Details</a>' + action + "</div></div></article>";
  }
  function featured(n) {
    var f = P.filter(function (p) { return p.featured && !p.comingSoon; });
    P.forEach(function (p) { if (f.indexOf(p) < 0 && !p.comingSoon) f.push(p); });
    return f.slice(0, n);
  }
  function screen(p, v) {
    var m = p.modules[v.module || 0] || p.modules[0], inner = "", title = pname(p);
    if (v.kind === "contents") {
      inner = '<div class="scr-list">' + p.modules.slice(0, 8).map(function (x, i) { return "<div><b>" + (i + 1) + ". " + esc(x.title) + "</b><span>" + (x.items.length ? x.items.length + " topics" : "") + "</span></div>"; }).join("") + (p.modules.length > 8 ? '<div><b class="mute">+ ' + (p.modules.length - 8) + " more modules</b><span></span></div>" : "") + "</div>";
    } else if (v.kind === "lesson") {
      inner = '<div class="scr-doc"><div class="k">Section ' + ((v.module || 0) + 1) + " of " + p.modules.length + "</div><h5>" + esc(m.title) + "</h5>" + m.items.slice(0, 6).map(function (i, k) { return "<p>" + esc(i) + '</p><div class="ln ' + (k % 2 ? "s" : "m") + '"></div>'; }).join("") + "</div>";
    } else if (v.kind === "folders") {
      inner = '<div class="scr-folders">' + p.modules.slice(0, 6).map(function (x) { return "<div><b>" + esc(x.title) + "</b><span>" + x.items.length + " items</span></div>"; }).join("") + "</div>";
    } else if (v.kind === "files") {
      inner = '<div class="scr-list">' + m.items.slice(0, 9).map(function (i) { return "<div><b>" + esc(i) + "</b><span>" + (/sfx|music|sound/i.test(i) ? "audio" : /font/i.test(i) ? "font" : /contract|guide|question|template|script|cv|baseline|package|files/i.test(i) ? "doc" : "file") + "</span></div>"; }).join("") + "</div>";
      title = m.title;
    }
    return '<figure class="screen" style="margin:0"><div class="bar"><i></i><i></i><i></i><span>' + esc(title) + '</span></div><div class="in">' + inner + "</div><figcaption>" + esc(v.caption) + "</figcaption></figure>";
  }
  function reviews(slug) {
    var list = (window.TESTIMONIALS || []).filter(function (t) { return !slug || t.product === slug || t.product === "all"; });
    if (!list.length) return "";
    return '<div class="reviews">' + list.map(function (t) {
      var prod = P.filter(function (p) { return p.slug === t.product; })[0];
      return '<figure class="review" style="margin:0">' + (t.image ? '<img src="' + ROOT + esc(t.image) + '" alt="' + esc(t.alt || "Buyer review screenshot") + '" loading="lazy">' : "") + (t.quote ? "<blockquote>" + esc(t.quote) + "</blockquote>" : "") +
        '<figcaption class="who">' + esc(t.name || "") + (t.source ? ", " + esc(t.source) : "") + (prod && !slug ? '<br><span class="tag" style="margin-top:8px">' + esc(pname(prod)) + "</span>" : "") + "</figcaption></figure>";
    }).join("") + "</div>";
  }
  function faqList(items) {
    return '<div class="faq">' + items.map(function (q) { return "<details><summary>" + esc(q[0]) + '</summary><div class="a">' + q[1] + "</div></details>"; }).join("") + "</div>";
  }
  function allFaq() { return (window.FAQ || []).reduce(function (a, g) { return a.concat(g.items); }, []); }
  function current() { var s = body.dataset.product; return P.filter(function (p) { return p.slug === s; })[0]; }

  /* ---------- pages ---------- */
  var render = {
    home: function () {
      var f = featured(3), cls = ["f1", "f2", "f3"];
      $("#fan").innerHTML = f.map(function (p, i) { return cover(p, { lg: true, href: pageUrl(p), cls: cls[i], label: true }); }).join("");
      var live = P.filter(function (p) { return !p.comingSoon; }), prices = live.map(function (p) { return p.price; });
      $("#range").textContent = money(Math.min.apply(null, prices)) + " to " + money(Math.max.apply(null, prices));
      $("#count").textContent = live.length;
      $("#allcount").textContent = "See all " + P.length + " products";
      $("#featured").innerHTML = featured(3).map(function (p) { return card(p, "home"); }).join("");
      var rv = reviews(); if (rv) { $("#reviews").innerHTML = rv; $("#reviews-band").hidden = false; }
      $("#faq").innerHTML = faqList(allFaq().slice(0, 5));
    },
    products: function () {
      var cats = Object.keys(C).filter(function (k) { return P.some(function (p) { return p.category === k; }); });
      var state = { cat: "all", q: "", sort: "featured" };
      $("#chips").innerHTML = ['<button aria-pressed="true" data-cat="all">All (' + P.length + ")</button>"].concat(cats.map(function (k) { return '<button aria-pressed="false" data-cat="' + k + '">' + esc(C[k].name) + " (" + P.filter(function (p) { return p.category === k; }).length + ")</button>"; })).join("");
      function draw() {
        var list = P.filter(function (p) { return (state.cat === "all" || p.category === state.cat) && (!state.q || (p.name + " " + p.short).toLowerCase().indexOf(state.q) > -1); });
        if (state.sort === "low") list = list.slice().sort(function (a, b) { return a.price - b.price; });
        if (state.sort === "high") list = list.slice().sort(function (a, b) { return b.price - a.price; });
        if (state.sort === "featured") list = list.slice().sort(function (a, b) { return (b.featured ? 1 : 0) - (a.featured ? 1 : 0); });
        $("#catalog").innerHTML = list.length ? '<div class="cards">' + list.map(function (p) { return card(p, "catalog"); }).join("") + "</div>" : '<p class="empty-state">No products match that search. Try another word or choose All.</p>';
        $("#shown").textContent = list.length + (list.length === 1 ? " product" : " products");
      }
      $("#chips").addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; state.cat = b.dataset.cat; this.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); draw(); });
      $("#q").addEventListener("input", function () { state.q = this.value.trim().toLowerCase(); draw(); });
      $("#sort").addEventListener("change", function () { state.sort = this.value; draw(); });
      draw();
    },
    product: function () {
      var p = current(); if (!p) return;
      var cat = C[p.category] || { name: "" };
      var facts = (p.facts || []).map(function (f) { return "<div><span>" + esc(f[0]) + "</span><strong>" + (f[1] === "CONFIRM" ? '<span class="todo">CONFIRM</span>' : esc(f[1])) + "</strong></div>"; }).join("");
      var notes = "";
      var mods = p.modules.map(function (m, mi) {
        if (!m.items.length) return '<details class="mod flat"><summary><h3>' + esc(m.title) + "</h3></summary></details>";
        return '<details class="mod"' + (mi === 0 ? " open" : "") + ">" + "<summary><h3>" + esc(m.title) + '</h3><span class="n">' + m.items.length + (m.items.length === 1 ? " item" : " items") + "</span></summary><ul>" + m.items.map(function (i) { return "<li>" + (i.indexOf("CONFIRM") === 0 ? '<span class="todo">' + esc(i) + "</span>" : esc(i)) + "</li>"; }).join("") + "</ul></details>";
      }).join("");
      var incl = p.included.map(function (i) { return "<div><h4>" + esc(i[0]) + "</h4><p>" + esc(i[1]) + "</p></div>"; }).join("");
      var shots = p.previews.map(function (v) { return v.image ? '<figure class="screen" style="margin:0"><img src="' + ROOT + esc(v.image) + '" alt="' + esc(v.caption) + '" loading="lazy"><figcaption>' + esc(v.caption) + "</figcaption></figure>" : screen(p, v); }).join("");
      var related = P.filter(function (o) { return o.slug !== p.slug && o.category === p.category; });
      if (!related.length) related = P.filter(function (o) { return o.slug !== p.slug && o.featured; });
      var faqs = (p.faq || []).concat([allFaq()[4], allFaq()[1], allFaq()[allFaq().length - 3]].filter(Boolean));
      var pts = p.included.slice(0, 4).map(function (i) { return "<li>" + esc(i[0]) + "</li>"; }).join("");

      $("#product").innerHTML =
        '<div class="wrap crumbs"><a href="' + ROOT + 'products.html">All products</a> / ' + esc(cat.name) + "</div>" +
        '<section class="p-hero"><div class="wrap p-hero-grid"><div><span class="tag">' + esc(cat.name) + "</span><h1>" + esc(p.name) + '</h1><p class="lede" style="max-width:600px">' + esc(p.headline) + '</p><div class="buyline" id="herobuy"><span class="price num">' + money(p.price) + "</span>" + (p.comingSoon ? '<span class="tag">Coming soon</span>' : buyBtn(p, "Buy on Payhip", "hero")) + '<a class="textlink" href="#learn">See what\'s inside</a></div>' + notes + '<div class="factbar" style="--n:' + p.facts.length + '">' + facts + "</div></div>" + cover(p, { lg: true }) + "</div></section>" +
        '<section class="band tight"><div class="wrap"><div class="pair"><div><h2>What it is</h2><p>' + esc(p.intro) + '</p></div><div><h2>The problem it solves</h2><p>' + esc(p.problem) + "</p></div></div></div></section>" +
        '<section class="band" id="learn"><div class="wrap"><h2 class="sec-h sm">' + esc(p.modulesLabel || "What you'll learn") + '</h2><div class="mods">' + mods + "</div></div></section>" +
        '<section class="band"><div class="wrap"><h2 class="sec-h sm">What\'s included</h2><div class="incl">' + incl + "</div></div></section>" +
        '<section class="band"><div class="wrap"><h2 class="sec-h sm">Preview</h2><div class="previews">' + shots + "</div></div></section>" +
        '<section class="band"><div class="wrap fit"><div class="yes"><h3>Good fit if</h3><ul>' + p.forYou.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul></div><div class="no"><h3>Skip it if</h3><ul>' + p.skip.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div></div></section>" +
        '<section class="band tight"><div class="wrap"><p class="statement">' + esc(p.why) + "</p></div></section>" +
        (reviews(p.slug) ? '<section class="band"><div class="wrap"><h2 class="sec-h sm">From buyers</h2>' + reviews(p.slug) + "</div></section>" : "") +
        '<section class="band"><div class="wrap narrow"><h2 class="sec-h sm">Questions</h2>' + faqList(faqs) + '<p style="margin-top:20px"><a class="textlink" href="' + ROOT + 'faq.html">All questions</a></p></div></section>' +
        '<section class="band"><div class="wrap"><div class="pricebox"><div><h2>' + esc(p.name) + "</h2><ul>" + pts + '</ul></div><div><span class="price num">' + money(p.price) + "</span>" + buyBtn(p, "Buy on Payhip", "pricebox") + "<small>Secure checkout and instant delivery by Payhip</small></div></div></div></section>" +
        '<section class="band"><div class="wrap"><div class="group-h"><h2>You might also need</h2><a class="textlink" href="' + ROOT + 'products.html">All products</a></div><div class="ledger">' + related.slice(0, 2).map(row).join("") + "</div></div></section>";

      var ld = document.createElement("script"); ld.type = "application/ld+json";
      ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.short, brand: { "@type": "Brand", name: "StoicTalk" },
        offers: { "@type": "Offer", price: String(p.price), priceCurrency: "USD", availability: "https://schema.org/InStock", url: p.payhip } });
      document.head.appendChild(ld);

      if (p.comingSoon) return;
      var bar = document.createElement("div"); bar.className = "buybar"; bar.setAttribute("aria-label", "Buy " + p.name);
      bar.innerHTML = '<div><div class="bn">' + esc(pname(p)) + '</div><div class="bp num">' + money(p.price) + "</div></div>" + buyBtn(p, "Buy now", "sticky", "sm");
      body.appendChild(bar); body.classList.add("has-buybar");
      if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { bar.classList.toggle("show", !e[0].isIntersecting); }).observe($("#herobuy"));
    },
    faq: function () {
      $("#faqall").innerHTML = (window.FAQ || []).map(function (g) { return '<section class="group"><div class="group-h"><h2>' + esc(g.group) + "</h2></div>" + faqList(g.items) + "</section>"; }).join("");
    },
    about: function () {}
  };

  nav(); foot();
  if (render[PAGE]) render[PAGE]();
  consent();
})();
