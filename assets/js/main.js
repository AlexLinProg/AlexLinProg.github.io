// Язык (localStorage важнее navigator.language) и сборка разделов из data/*.js.
(function () {
  var KEY = "lang";
  var dict = window.I18N;
  var PROJECTS = window.PROJECTS || [];
  var DEVLOG = window.DEVLOG || [];
  var lang;

  function detect() {
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    if (saved === "ru" || saved === "en") return saved;
    var nav = (navigator.language || "en").toLowerCase();
    return nav.indexOf("ru") === 0 ? "ru" : "en";
  }

  function t(key) { return dict[lang][key] != null ? dict[lang][key] : key; }

  // Маленький помощник для DOM без innerHTML.
  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "class") n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function chips(list) {
    return el("ul", { class: "chips" }, list.map(function (s) { return el("li", { class: "chip", text: s }); }));
  }
  function ext(href, label, cls) {
    return el("a", { href: href, class: cls || "", rel: "noopener", target: "_blank", text: label });
  }

  function formatDate(iso) {
    var p = iso.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    try {
      return d.toLocaleDateString(lang === "ru" ? "ru-RU" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
    } catch (e) { return iso; }
  }

  function renderProjects() {
    var box = document.getElementById("project-list");
    if (!box) return;
    box.textContent = "";
    PROJECTS.forEach(function (p) {
      var tx = p[lang];
      var page = "project.html?p=" + encodeURIComponent(p.id);
      box.appendChild(el("li", { class: "card project" }, [
        el("h3", null, [el("a", { href: page, class: "stretch", text: p.name })]),
        el("p", { text: tx.short }),
        chips(p.stack),
        el("div", { class: "card-links" }, [
          el("span", { class: "more", "aria-hidden": "true", text: t("projects.more") + " ›" }),
          ext(p.repo, t("projects.code") + " ↗", "code-link")
        ])
      ]));
    });
  }

  function renderDevlog() {
    var box = document.getElementById("devlog-list");
    if (!box) return;
    box.textContent = "";
    DEVLOG.forEach(function (d) {
      var tx = d[lang];
      var body = [el("h3", { text: tx.title }), el("p", { text: tx.text })];
      if (d.image) body.push(el("img", { src: d.image, alt: tx.imageAlt || tx.title, loading: "lazy" }));
      if (d.link) body.push(ext(d.link, tx.linkText || d.link));
      box.appendChild(el("li", { class: "log" }, [
        el("time", { class: "log-date mono", datetime: d.date, text: formatDate(d.date) }),
        el("div", { class: "log-body" }, body)
      ]));
    });
  }

  // Скрин крупно поверх страницы. Закрывается кликом, Esc или крестиком.
  var viewer;
  function openShot(src, alt, wide) {
    if (!viewer || typeof viewer.showModal !== "function") {
      viewer = document.createElement("dialog");
      if (typeof viewer.showModal !== "function") { window.open(src, "_blank"); return; }
      viewer.className = "viewer";
      viewer.appendChild(el("button", { type: "button", class: "viewer-close" }));
      viewer.appendChild(el("img", { class: "viewer-img" }));
      viewer.addEventListener("click", function () { viewer.close(); });
      viewer.addEventListener("close", function () { viewer.querySelector("img").removeAttribute("src"); });
      document.body.appendChild(viewer);
    }
    var btn = viewer.querySelector("button");
    btn.textContent = "×";
    btn.setAttribute("aria-label", t("project.close"));
    var img = viewer.querySelector("img");
    img.src = src;
    img.alt = alt;
    viewer.classList.toggle("viewer-wide", !!wide);
    viewer.showModal();
    viewer.scrollTop = 0;
    viewer.scrollLeft = 0;
  }

  function renderProjectPage() {
    var box = document.getElementById("project-page");
    if (!box) return;
    var m = /[?&]p=([^&#]+)/.exec(location.search);
    var id = m ? decodeURIComponent(m[1]) : "";
    var p = PROJECTS.filter(function (x) { return x.id === id; })[0];
    box.textContent = "";
    if (!p) {
      box.appendChild(el("p", { class: "lead", text: t("project.notFound") }));
      return;
    }
    var tx = p[lang];
    document.title = p.name + " - Alex Lin";
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", tx.short);

    // У языка может быть свой набор скринов, иначе общий.
    var list = tx.shots && tx.shots.length ? tx.shots : (p.shots || []);
    var shots = el("div", { class: "shots" + (p.wideShots ? " shots-wide" : "") });
    if (list.length) {
      list.forEach(function (src, i) {
        var alt = t("project.shotAlt") + " " + (i + 1) + ": " + p.name;
        var a = el("a", { href: src, class: "shot-link", target: "_blank" }, [
          el("img", { src: src, alt: alt, loading: "lazy", class: "shot" })
        ]);
        a.addEventListener("click", function (e) {
          if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
          e.preventDefault();
          openShot(src, alt, p.wideShots);
        });
        shots.appendChild(a);
      });
    } else {
      for (var i = 0; i < 3; i++) shots.appendChild(el("div", { class: "shot shot-empty mono", text: t("project.shotSoon") }));
    }

    box.appendChild(el("p", { class: "hello mono", text: "> cat " + p.id + ".md" }));
    box.appendChild(el("h1", { class: "page-title", text: p.name }));
    box.appendChild(el("p", { class: "lead", text: tx.about }));
    box.appendChild(el("h2", { class: "h-sub", text: t("project.features") }));
    box.appendChild(el("ul", { class: "features" }, tx.features.map(function (f) { return el("li", { text: f }); })));
    box.appendChild(el("h2", { class: "h-sub", text: t("project.shots") }));
    box.appendChild(shots);
    box.appendChild(el("h2", { class: "h-sub", text: t("project.stack") }));
    box.appendChild(chips(p.stack));
    box.appendChild(el("p", { class: "btns" }, [ext(p.repo, t("project.code") + " ↗", "btn btn-primary")]));
  }

  function apply(newLang) {
    lang = newLang;
    document.documentElement.lang = lang;
    document.title = t("meta.title");
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t("meta.description"));
    document.querySelectorAll("[data-i18n]").forEach(function (n) { n.textContent = t(n.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (n) { n.setAttribute("aria-label", t(n.getAttribute("data-i18n-aria"))); });
    renderProjects();
    renderDevlog();
    renderProjectPage();
  }

  apply(detect());

  var btn = document.getElementById("lang-toggle");
  if (btn) btn.addEventListener("click", function () {
    var next = lang === "ru" ? "en" : "ru";
    try { localStorage.setItem(KEY, next); } catch (e) {}
    apply(next);
  });
})();
