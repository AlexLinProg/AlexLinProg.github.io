// Язык (localStorage важнее navigator.language), тема и сборка разделов из data/*.js.
(function () {
  var KEY = "lang";
  var dict = window.I18N;
  if (!dict) return;
  // Битый или пустой data/*.js не должен ронять страницу: берём только массивы.
  function arr(v) { return Array.isArray(v) ? v : []; }
  // hidden: true в data/projects.js: проекта нет ни в списке, ни на своей странице.
  var PROJECTS = arr(window.PROJECTS).filter(function (p) { return p && typeof p === "object" && p.hidden !== true; });
  var DEVLOG = arr(window.DEVLOG);
  var REVIEWS = arr(window.REVIEWS);
  var BOT = "https://t.me/AlexLinReviewsBot";
  var REVIEWS_STEP = 4;
  var reviewsShown = REVIEWS_STEP;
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
      if (attrs[k] == null) continue;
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

  // Текст из данных: только строка или число, остальное (объекты, null) не выводим.
  function str(v) { return typeof v === "string" ? v : typeof v === "number" ? String(v) : ""; }
  function validDate(iso) { return typeof iso === "string" && /^\d{4}-\d{2}-\d{2}$/.test(iso) ? iso : null; }

  // Одна битая запись не должна ломать весь список.
  function each(list, fn) {
    list.forEach(function (x) {
      try { fn(x); } catch (e) { if (window.console) console.warn("skip item", e); }
    });
  }

  function formatDate(iso) {
    if (!validDate(iso)) return "";
    var p = iso.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    if (isNaN(d.getTime())) return iso;
    try {
      return d.toLocaleDateString(lang === "ru" ? "ru-RU" : "en-GB", { day: "numeric", month: "short", year: "numeric" });
    } catch (e) { return iso; }
  }

  // ---------- Проекты: листание страницами ----------
  // Карточек на странице: столбцы сетки (из CSS) x 2 ряда. Всё влезло: кнопки скрыты.
  var projPage = 0;
  var PROJ_LAST = "lastProject";
  function perPage(box) {
    var cols = getComputedStyle(box).gridTemplateColumns.split(" ").filter(Boolean).length || 1;
    return cols * 2;
  }
  function pages(box) { return Math.max(1, Math.ceil(PROJECTS.length / perPage(box))); }

  function renderProjects() {
    var box = document.getElementById("project-list");
    if (!box) return;
    box.textContent = "";
    PROJECTS.forEach(function (p, i) {
      try {
        var tx = p[lang];
        var page = "project.html?p=" + encodeURIComponent(p.id);
        var li = el("li", { class: "card project", "data-i": i }, [
          el("h3", null, [el("a", { href: page, class: "stretch", text: p.name })]),
          el("p", { text: tx.short }),
          chips(p.stack),
          el("div", { class: "card-links" }, [
            el("span", { class: "more", "aria-hidden": "true", text: t("projects.more") + " ›" }),
            ext(p.repo, t("projects.code") + " ↗", "code-link")
          ])
        ]);
        li.querySelector(".stretch").addEventListener("click", function () {
          try { sessionStorage.setItem(PROJ_LAST, p.id); } catch (e) {}
        });
        box.appendChild(li);
      } catch (e) { if (window.console) console.warn("skip item", e); }
    });
    showProjPage(false);
  }

  function chevron(d) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    var path = document.createElementNS(ns, "path");
    path.setAttribute("d", d);
    svg.appendChild(path);
    return svg;
  }

  function pagerEl() {
    var nav = document.getElementById("project-pager");
    if (nav || !document.getElementById("project-list")) return nav;
    nav = el("nav", { id: "project-pager", class: "pager" }, [
      el("button", { type: "button", class: "pager-btn", "data-dir": "-1" }, [chevron("M15 5l-7 7 7 7")]),
      el("span", { class: "pager-num mono", "aria-hidden": "true" }),
      el("span", { class: "sr-only", "aria-live": "polite" }),
      el("button", { type: "button", class: "pager-btn", "data-dir": "1" }, [chevron("M9 5l7 7-7 7")])
    ]);
    nav.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".pager-btn") : null;
      if (b) goProjPage(projPage + Number(b.getAttribute("data-dir")));
    });
    document.getElementById("project-list").insertAdjacentElement("afterend", nav);
    return nav;
  }

  function goProjPage(n) {
    var box = document.getElementById("project-list");
    if (!box) return;
    var total = pages(box);
    if (n < 0 || n >= total || n === projPage) return;
    projPage = n;
    showProjPage(true);
  }

  function showProjPage(moved) {
    var box = document.getElementById("project-list");
    var nav = pagerEl();
    if (!box || !nav) return;
    var size = perPage(box), total = pages(box);
    if (projPage >= total) projPage = total - 1;
    var items = box.children;
    for (var i = 0; i < items.length; i++) {
      var on = Math.floor(i / size) === projPage;
      items[i].hidden = !on;
      items[i].classList.toggle("page-in", on && moved);
    }
    nav.hidden = total < 2;
    nav.setAttribute("aria-label", t("projects.pager"));
    var btns = nav.querySelectorAll(".pager-btn");
    [[btns[0], projPage === 0, "projects.prev"], [btns[1], projPage === total - 1, "projects.next"]].forEach(function (x) {
      // aria-disabled вместо disabled: фокус не теряется, когда дошли до края
      x[0].setAttribute("aria-disabled", x[1] ? "true" : "false");
      x[0].setAttribute("aria-label", t(x[2]));
      x[0].title = t(x[2]);
    });
    nav.querySelector(".pager-num").textContent = (projPage + 1) + " / " + total;
    nav.querySelector(".sr-only").textContent = moved ? t("projects.page").replace("{n}", projPage + 1).replace("{m}", total) : "";
  }

  function initProjPager() {
    var box = document.getElementById("project-list");
    if (!box) return;
    // вернулись со страницы проекта: открываем страницу, где он лежит
    var last = null;
    try { last = sessionStorage.getItem(PROJ_LAST); } catch (e) {}
    PROJECTS.forEach(function (p, i) { if (p.id === last) projPage = Math.floor(i / perPage(box)); });
    showProjPage(false);
    // ширина поменялась: число карточек на странице другое, первая видимая остаётся на экране
    var size = perPage(box);
    window.addEventListener("resize", function () {
      var now = perPage(box);
      if (now === size) return;
      projPage = Math.floor(projPage * size / now);
      size = now;
      showProjPage(false);
    });
    // стрелки клавиатуры, когда фокус внутри раздела «Проекты»
    var sec = document.getElementById("projects") || box;
    sec.addEventListener("keydown", function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      var before = projPage;
      goProjPage(projPage + (e.key === "ArrowRight" ? 1 : -1));
      if (projPage === before) return;
      e.preventDefault();
      // фокус был на карточке, которая теперь скрыта: переносим на первую карточку новой страницы
      if (box.contains(document.activeElement)) {
        var first = box.querySelector("li:not([hidden]) .stretch");
        if (first) first.focus();
      }
    });
    // свайп на телефоне
    var sx = null, sy = 0;
    box.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 1) { sx = null; return; }
      sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    }, { passive: true });
    box.addEventListener("touchend", function (e) {
      if (sx == null || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) goProjPage(projPage + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  // Данные приходят от PAI: ссылки только https, картинки только из assets/devlog/.
  function safeUrl(u) { return typeof u === "string" && /^https:\/\/[^\s"'<>]+$/.test(u) ? u : ""; }
  function safeImage(u) { return typeof u === "string" && /^assets\/devlog\/[\w.-]+\.(webp|png|jpe?g)$/i.test(u) ? u : ""; }

  // Картинка-ссылка, которая открывается крупно (как скрины на странице проекта).
  function zoomable(src, alt, cls, wide) {
    var a = el("a", { href: src, class: "shot-link " + (cls || ""), target: "_blank" }, [
      el("img", { src: src, alt: alt, loading: "lazy", class: "shot" })
    ]);
    a.addEventListener("click", function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
      e.preventDefault();
      openShot(src, alt, wide);
    });
    return a;
  }

  // ---------- Devlog: записи свёрнуты, по кнопке раскрываются ----------
  var PREVIEW = 150;
  var logOpen = {};
  // Начало текста до PREVIEW символов, по границе слова, с многоточием.
  function preview(text) {
    var flat = text.replace(/\s+/g, " ").trim();
    if (flat.length <= PREVIEW) return flat;
    var cut = flat.slice(0, PREVIEW + 1);
    var sp = cut.lastIndexOf(" ");
    cut = sp > PREVIEW * 0.6 ? cut.slice(0, sp) : flat.slice(0, PREVIEW);
    return cut.replace(/[\s.,;:!?(]+$/, "") + "…";
  }
  function paras(text) {
    return text.split(/\n\s*\n/).map(function (s) { return s.trim(); }).filter(Boolean)
      .map(function (s) { return el("p", { text: s }); });
  }
  function setLog(li, open) {
    var b = li.querySelector(".log-toggle");
    if (!b) return;
    li.classList.toggle("open", open);
    li.querySelector(".log-preview").hidden = open;
    li.querySelector(".log-full").hidden = !open;
    b.setAttribute("aria-expanded", open ? "true" : "false");
    b.querySelector("span").textContent = t(open ? "devlog.collapse" : "devlog.expand");
  }

  function renderDevlog() {
    var box = document.getElementById("devlog-list");
    if (!box) return;
    box.textContent = "";
    DEVLOG.forEach(function (d, i) {
      try {
        if (!d || typeof d !== "object") return;
        var tx = d[lang] || d.en || d.ru || {};
        var title = str(tx.title);
        var text = str(tx.text);
        if (!title) return;
        var full = text ? paras(text) : [];
        var img = safeImage(d.image);
        if (img) full.push(zoomable(img, title, "log-img"));
        var links = [];
        var href = safeUrl(d.link);
        if (href) links.push(ext(href, t("devlog.link") + " ↗"));
        var proj = typeof d.project === "string" && PROJECTS.filter(function (x) { return x.id === d.project; })[0];
        if (proj) links.push(el("a", { href: "project.html?p=" + encodeURIComponent(proj.id), text: t("devlog.project") + ": " + proj.name + " ›" }));
        if (links.length) full.push(el("p", { class: "log-links" }, links));

        var head = [el("time", { class: "mono", datetime: validDate(d.date), text: formatDate(d.date) })];
        if (typeof d.kind === "string" && /^(order|personal|news)$/.test(d.kind)) head.push(el("span", { class: "log-kind mono", text: t("devlog.kind." + d.kind) }));
        var body = el("div", { class: "log-body" }, [el("h3", { text: title })]);
        var li = el("li", { class: "log" }, [el("div", { class: "log-date mono" }, head), body]);

        // короткая запись без фото целиком влезает в превью: без кнопки
        var short = text.replace(/\s+/g, " ").trim().length <= PREVIEW && !img && text.indexOf("\n") < 0;
        if (short) {
          full.forEach(function (n) { body.appendChild(n); });
        } else {
          var key = (validDate(d.date) || "") + "|" + i;
          var id = "log-full-" + i;
          body.appendChild(el("p", { class: "log-preview", text: preview(text) }));
          body.appendChild(el("div", { class: "log-full", id: id }, full));
          var b = el("button", { type: "button", class: "log-toggle", "aria-controls": id }, [
            el("span"), chevron("M6 9l6 6 6-6")
          ]);
          b.addEventListener("click", function () {
            var open = !li.classList.contains("open");
            logOpen[key] = open;
            setLog(li, open);
            // свернули длинную запись: возвращаем её начало на экран
            if (!open && li.getBoundingClientRect().top < 0) li.scrollIntoView({ block: "start" });
          });
          body.appendChild(b);
          setLog(li, !!logOpen[key]);
        }
        box.appendChild(li);
      } catch (e) { if (window.console) console.warn("skip item", e); }
    });
  }

  // ---------- Отзывы ----------
  function plural(n, forms) {
    if (lang !== "ru") return n === 1 ? forms[0] : forms[1];
    var m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return forms[0];
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return forms[1];
    return forms[2];
  }
  function stars(r) {
    var s = el("span", { class: "stars", role: "img", "aria-label": t("reviews.rating").replace("{n}", r) });
    for (var i = 1; i <= 5; i++) s.appendChild(el("span", { class: i <= r ? "on" : "off", "aria-hidden": "true", text: "★" }));
    return s;
  }
  function rating(r) {
    var n = Number(r && r.rating);
    return n >= 1 && n <= 5 && n % 1 === 0 ? n : 0;
  }
  function askUrl(r) {
    if (r.contact === "public" && typeof r.tg === "string" && /^[A-Za-z0-9_]{4,32}$/.test(r.tg)) return "https://t.me/" + r.tg;
    if (r.contact === "bot" && /^\d+$/.test(String(r.id))) return BOT + "?start=ask_" + r.id;
    return "";
  }

  function reviewCard(r) {
    var rl = r.lang === "ru" ? "ru" : "en";
    var who = [el("b", { class: "rv-name", text: str(r.name) })];
    if (str(r.company)) who.push(el("span", { class: "rv-company", text: str(r.company) }));
    var top = el("div", { class: "rv-top" }, [
      stars(rating(r)),
      el("time", { class: "mono rv-date", datetime: validDate(r.date), text: formatDate(r.date) })
    ]);
    var facts = el("dl", { class: "rv-facts" });
    [["service", str(r.service)], ["work", str(r.work)], ["period", str(r.period)], ["cost", str(r.cost)]].forEach(function (f) {
      if (!f[1]) return;
      facts.appendChild(el("div", null, [
        el("dt", { text: t("reviews.f." + f[0]) }),
        el("dd", { lang: rl, text: f[1] })
      ]));
    });
    var card = el("li", { class: "card review" }, [
      top,
      el("p", { class: "rv-who", lang: rl }, who),
      facts,
      str(r.text) ? el("blockquote", { class: "rv-text", lang: rl, text: str(r.text) }) : null
    ]);
    var link = safeUrl(r.link);
    if (link) card.appendChild(el("p", { class: "rv-link" }, [ext(link, t("reviews.result") + " ↗")]));
    if (r.reply && str(r.reply.text)) {
      card.appendChild(el("div", { class: "rv-reply" }, [
        el("p", { class: "rv-reply-h mono" }, [
          el("span", { text: t("reviews.reply") }),
          validDate(r.reply.date) ? el("time", { datetime: r.reply.date, text: " · " + formatDate(r.reply.date) }) : null
        ]),
        el("p", { text: str(r.reply.text) })
      ]));
    }
    var ask = askUrl(r);
    if (ask) {
      card.appendChild(el("div", { class: "rv-ask" }, [
        el("span", { class: "rv-ok", text: "✔ " + t("reviews.ready") }),
        ext(ask, t("reviews.ask") + " ↗", "btn btn-ghost btn-sm")
      ]));
    }
    return card;
  }

  function renderReviews() {
    var box = document.getElementById("review-list");
    if (!box) return;
    var sum = document.getElementById("review-summary");
    var more = document.getElementById("review-more");
    var list = REVIEWS.filter(function (r) { return r && typeof r === "object" && rating(r) && (str(r.name) || str(r.text)); });
    box.textContent = "";
    sum.textContent = "";
    more.hidden = true;
    // пустой список: вместо полоски с кнопкой и подписи одна карточка с приглашением
    document.getElementById("review-bar").hidden = !list.length;
    document.getElementById("review-lead").hidden = !list.length;
    if (!list.length) {
      box.appendChild(el("li", { class: "card review-empty" }, [
        el("p", { text: t("reviews.empty") }),
        ext(BOT + "?start=review", t("reviews.leave"), "btn btn-primary")
      ]));
      return;
    }
    var avg = list.reduce(function (a, r) { return a + rating(r); }, 0) / list.length;
    var avgText = (Math.round(avg * 10) / 10).toLocaleString(lang === "ru" ? "ru-RU" : "en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    sum.appendChild(el("span", { class: "rv-avg", text: "★ " + avgText }));
    sum.appendChild(el("span", { class: "rv-count", text: list.length + " " + plural(list.length, t("reviews.count").split("|")) }));
    each(list.slice(0, reviewsShown), function (r) { box.appendChild(reviewCard(r)); });
    if (list.length > reviewsShown) {
      more.hidden = false;
      more.textContent = t("reviews.more") + " (" + (list.length - reviewsShown) + ")";
    }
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
        var a = zoomable(src, alt, "", p.wideShots);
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

    // соседние проекты (по кругу), скрытые не считаются
    try { sessionStorage.setItem(PROJ_LAST, p.id); } catch (e) {}
    var n = PROJECTS.length, at = PROJECTS.indexOf(p);
    if (n > 1) {
      var prev = PROJECTS[(at - 1 + n) % n], next = PROJECTS[(at + 1) % n];
      var link = function (q, cls, label, dir) {
        var a = el("a", { href: "project.html?p=" + encodeURIComponent(q.id), class: "proj-nav-link " + cls, rel: dir }, [
          el("span", { class: "proj-nav-label mono", text: label }),
          el("span", { class: "proj-nav-name", text: q.name })
        ]);
        a.insertBefore(chevron(dir === "prev" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"), dir === "prev" ? a.firstChild : null);
        return a;
      };
      box.appendChild(el("nav", { class: "proj-nav", "aria-label": t("project.nav") }, [
        link(prev, "proj-prev", t("project.prev"), "prev"),
        link(next, "proj-next", t("project.next"), "next")
      ]));
    }
  }

  // ---------- Тема ----------
  // Начальное значение ставит скрипт в <head>. Без сохранённого выбора следуем за системой.
  var THEME_KEY = "theme";
  var root = document.documentElement;
  function theme() { return root.getAttribute("data-theme") === "light" ? "light" : "dark"; }
  function themeLabel() {
    var b = document.getElementById("theme-toggle");
    if (!b) return;
    var label = t(theme() === "light" ? "nav.toDark" : "nav.toLight");
    b.setAttribute("aria-label", label);
    b.title = label;
  }
  function setTheme(th) {
    root.setAttribute("data-theme", th);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", th === "light" ? "#f6f4fb" : "#0e0b16");
    themeLabel();
    try { window.dispatchEvent(new Event("themechange")); } catch (e) {}
  }
  function savedTheme() {
    try { var v = localStorage.getItem(THEME_KEY); return v === "light" || v === "dark" ? v : null; } catch (e) { return null; }
  }
  if (window.matchMedia) {
    var sys = window.matchMedia("(prefers-color-scheme: light)");
    var onSys = function () { if (!savedTheme()) setTheme(sys.matches ? "light" : "dark"); };
    if (sys.addEventListener) sys.addEventListener("change", onSys); else if (sys.addListener) sys.addListener(onSys);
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
    renderReviews();
    renderProjectPage();
    themeLabel();
  }

  apply(detect());
  initProjPager();

  var moreBtn = document.getElementById("review-more");
  if (moreBtn) moreBtn.addEventListener("click", function () {
    var first = document.querySelectorAll("#review-list > li").length;
    reviewsShown += REVIEWS_STEP;
    renderReviews();
    // фокус на первый новый отзыв, чтобы с клавиатуры не прыгать к началу
    var next = document.querySelectorAll("#review-list > li")[first];
    if (next) { next.setAttribute("tabindex", "-1"); next.focus({ preventScroll: false }); }
  });

  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var next = theme() === "light" ? "dark" : "light";
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    setTheme(next);
  });

  var btn = document.getElementById("lang-toggle");
  if (btn) btn.addEventListener("click", function () {
    var next = lang === "ru" ? "en" : "ru";
    try { localStorage.setItem(KEY, next); } catch (e) {}
    apply(next);
  });
})();
