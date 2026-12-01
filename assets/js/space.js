// Звёздное небо на canvas: мало звёзд, лёгкое мерцание.
// При prefers-reduced-motion рисуется один статичный кадр. Во фоновой вкладке анимация не идёт.
(function () {
  var canvas = document.getElementById("stars");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var stars = [], w = 0, h = 0, dpr = 1, raf = 0, last = 0;
  // Цвета звёзд из CSS-переменных темы (в светлой теме звёзды тёмные и бледнее).
  var col = { star: "#f3f0ff", star2: "#c4b5fd", alpha: 1, glow: "196,181,253" };
  function readColors() {
    var cs = getComputedStyle(document.documentElement);
    var light = document.documentElement.getAttribute("data-theme") === "light";
    col.star = cs.getPropertyValue("--star").trim() || "#f3f0ff";
    col.star2 = cs.getPropertyValue("--star2").trim() || "#c4b5fd";
    col.alpha = parseFloat(cs.getPropertyValue("--star-alpha")) || 1;
    col.glow = light ? "139,92,246" : "196,181,253";
  }

  // Детерминированный генератор: одинаковое небо при каждом ресайзе.
  function rng(seed) {
    return function () {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  function build() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var r = rng(16);
    var count = Math.min(260, Math.round((w * h) / 5200));
    stars = [];
    for (var i = 0; i < count; i++) {
      var big = r() < 0.06;
      stars.push({
        x: r() * w,
        y: r() * h,
        s: big ? 1.1 + r() * 0.8 : 0.35 + r() * 0.75,
        a: 0.35 + r() * 0.6,
        tw: 0.4 + r() * 1.4,          // скорость мерцания
        ph: r() * Math.PI * 2,
        violet: r() < 0.18
      });
    }
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    for (var i = 0; i < stars.length; i++) {
      var st = stars[i];
      var k = reduce.matches ? 1 : 0.65 + 0.35 * Math.sin(st.ph + t * 0.001 * st.tw);
      ctx.globalAlpha = st.a * k * col.alpha;
      ctx.fillStyle = st.violet ? col.star2 : col.star;
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.s, 0, Math.PI * 2);
      ctx.fill();
      if (st.s > 1.1) {               // мягкое свечение у крупных звёзд
        var g = ctx.createRadialGradient(st.x, st.y, 0, st.x, st.y, st.s * 4);
        g.addColorStop(0, "rgba(" + col.glow + ",.35)");
        g.addColorStop(1, "rgba(" + col.glow + ",0)");
        ctx.globalAlpha = st.a * k * col.alpha;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.s * 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }

  function loop(t) {
    raf = 0;
    if (t - last > 50) { draw(t); last = t; }   // ~20 кадров/с хватает для мерцания
    schedule();
  }
  function schedule() {
    if (!raf && !reduce.matches && !document.hidden) raf = requestAnimationFrame(loop);
  }
  function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; }

  var resizeTimer = 0;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { build(); draw(performance.now()); }, 150);
  });
  document.addEventListener("visibilitychange", function () { document.hidden ? stop() : schedule(); });
  (reduce.addEventListener ? reduce.addEventListener.bind(reduce, "change") : reduce.addListener.bind(reduce))(function () {
    stop(); draw(performance.now()); schedule();
  });

  window.addEventListener("themechange", function () { readColors(); draw(performance.now()); });

  readColors();
  build();
  draw(0);
  schedule();
})();
