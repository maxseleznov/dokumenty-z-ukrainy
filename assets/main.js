/* Документи з України — скрипти сайту (без залежностей) */
(function () {
  var RU = document.documentElement.lang === "ru";
  function L(uk, ru) { return RU ? ru : uk; }
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- мобільне меню ---------- */
  var burger = $(".burger"), mnav = $(".mnav");
  if (burger && mnav) {
    burger.addEventListener("click", function () { var o = mnav.classList.toggle("open"); burger.setAttribute("aria-expanded", o ? "true" : "false"); });
    mnav.addEventListener("click", function (e) { if (e.target.tagName === "A") { mnav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });
  }

  /* ---------- нижня панель: «Отримати документ» розкриває кнопки зв'язку ---------- */
  var sticky = $("details.sticky");
  if (sticky) document.addEventListener("click", function (e) {
    if (sticky.open && (!sticky.contains(e.target) || e.target.closest("a"))) sticky.open = false;
  });

  /* ---------- аналітика: натискання кнопок зв'язку ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-ch]");
    if (a && window.gtag) gtag("event", "generate_lead", { method: a.getAttribute("data-ch") });
  });

  /* ---------- сцена: шлях документа ---------- */
  var sc = $("#scene");
  function initScene() {
    var route = $("#route"), prog = $("#prog"), pack = $("#pack"), doc = $("#doc"), sig = $("#sig"), order = $("#order"), apo = $("#apo"),
      envg = $("#envg"), envf = $("#envf"), flap = $("#flap"), flapb = $("#flapb"), seal = $("#seal"), done = $("#done"), dest = $("#dest"),
      destRing = $("#destRing"), noteT = $("#noteT"), bar = $("#bar"), ct = $("#ct"), cd = $("#cd"), st = $$(".st", sc), stage = $(".stage", sc);
    var L = route.getTotalLength(); prog.style.strokeDasharray = L; var SL = sig.getTotalLength(); sig.style.strokeDasharray = SL;
    var T = st.map(function (li) { return [$("b", li).textContent, $(".d", li).textContent]; });
    var N = RU ? ["Договор подписан", "Ордер подан, документ получен", "Апостиль и отправка", "Доставлено до двери"] : ["Договір підписано", "Ордер подано, документ отримано", "Апостиль і відправка", "Доставлено до дверей"], cur = -1;
    var cl = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; }, ph = function (p, a, b) { return cl((p - a) / (b - a)); }, ez = function (t) { return t * t * (3 - 2 * t); };
    var pop = function (el, t) { el.setAttribute("opacity", t); var tr = el.getAttribute("data-tr"); if (tr === null) { tr = el.getAttribute("transform") || ""; el.setAttribute("data-tr", tr); } el.setAttribute("transform", tr + " scale(" + (1.6 - .6 * t) + ")"); };
    var render = function (p) {
      sig.style.strokeDashoffset = SL * (1 - ez(ph(p, .03, .2)));
      pop(order, ez(ph(p, .24, .32)));
      pop(apo, ez(ph(p, .5, .57)));
      var into = ez(ph(p, .6, .74));
      doc.setAttribute("transform", "translate(0," + (40 * into) + ") scale(" + (1 - .45 * into) + ")");
      envg.setAttribute("opacity", into > 0 ? 1 : 0); envf.setAttribute("opacity", ph(p, .66, .7));
      var fl = -1 + 2 * ez(ph(p, .72, .78));
      flap.setAttribute("transform", "translate(0,-30) scale(1," + fl + ") translate(0,30)");
      flapb.setAttribute("transform", "translate(0,-30) scale(1," + (fl < 0 ? -fl : 0) + ") translate(0,30)");
      flap.setAttribute("opacity", fl < 0 ? 0 : 1); seal.setAttribute("opacity", ez(ph(p, .78, .81)));
      var t = ez(ph(p, .82, .96)), pt = route.getPointAtLength(t * L), lift = Math.sin(t * Math.PI);
      pack.setAttribute("transform", "translate(" + pt.x + "," + pt.y + ") rotate(" + (10 * lift) + ") scale(" + (1 - .12 * lift) + ")");
      prog.style.strokeDashoffset = L * (1 - t);
      dest.setAttribute("opacity", .55 + .45 * t); destRing.setAttribute("r", 12 + 6 * ez(ph(p, .95, 1)));
      pop(done, ez(ph(p, .96, 1)));
      bar.style.width = (p * 100) + "%";
      var i = p < .22 ? 0 : p < .48 ? 1 : p < .8 ? 2 : 3;
      if (i !== cur) { cur = i; ct.textContent = T[i][0]; cd.textContent = T[i][1]; noteT.textContent = N[i]; st.forEach(function (li, k) { li.className = "st" + (k < i ? " done" : k === i ? " on" : ""); }); }
    };
    var tick = false, onS = function () {
      if (tick) return; tick = true;
      requestAnimationFrame(function () { tick = false; var r = sc.getBoundingClientRect(), m = sc.offsetHeight - stage.offsetHeight; render(cl(-r.top / m)); });
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) render(1);
    else { addEventListener("scroll", onS, { passive: true }); addEventListener("resize", onS); render(0); onS(); }
  }
  if (sc) {
    var started = false, start = function () {
      if (started) return; started = true; removeEventListener("scroll", start); removeEventListener("touchstart", start);
      (window.requestIdleCallback || function (f) { setTimeout(f, 1) })(initScene);
    };
    addEventListener("scroll", start, { passive: true, once: true });
    addEventListener("touchstart", start, { passive: true, once: true });
    addEventListener("load", function () { setTimeout(start, 3500); });
  }
})();
