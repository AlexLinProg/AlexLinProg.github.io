// Счётчик посещений GoatCounter (без cookies). Грузится только на настоящем сайте,
// при открытии файла с диска ничего не загружается.
(function () {
  if (location.hostname !== "alexlinprog.github.io") return;
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", "https://linprogen.goatcounter.com/count");
  document.head.appendChild(s);
})();
