/* Incantatio 2.0 · «I Doni» — avvio (incantatiogdr.forumfree.it).
   Si carica per primo dal riquadro "in cima": il tema (Lumos o Nox) e la porta chiusa per chi non ha un account. */
(function () {
  var H = document.documentElement;
  H.classList.add("inc-skin");
  var t = null;
  try { t = JSON.parse(localStorage.getItem("inc:theme") || "null"); } catch (e) {}
  H.classList.add(t === "nox" ? "inc-nox" : "inc-lumos");
  /* niente lampo senza stili: la pagina resta velata finche' la skin non e' pronta, poi si apre in dissolvenza */
  H.classList.add("i2-veil");
  var vs = document.createElement("style");
  vs.id = "i2-veil";
  vs.textContent = "html.i2-veil:not(.inc-locked) body{opacity:0!important}html.inc-skin body{transition:opacity .32s ease}html.i2-leave body{opacity:0!important;transition:opacity .16s ease!important}";
  (document.head || H).appendChild(vs);
  var lifted = false;
  window.INC_LIFT = function () {
    if (lifted) return; lifted = true;
    var go = function () { requestAnimationFrame(function () { H.classList.remove("i2-veil"); }); };
    if (document.fonts && document.fonts.ready) { var t0 = setTimeout(go, 700); document.fonts.ready.then(function () { clearTimeout(t0); go(); }); } else go();
  };
  setTimeout(function () { H.classList.remove("i2-veil"); }, 3500);
  /* uscendo: una dissolvenza breve, solo per i link normali del sito */
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.target && a.target !== "_self" || a.hasAttribute("download") || a.getAttribute("rel") === "external") return;
    var href = a.getAttribute("href") || "";
    if (!href || href.charAt(0) === "#" || /^(javascript|mailto|tel):/i.test(href)) return;
    var u; try { u = new URL(a.href, location.href); } catch (x) { return; }
    if (u.origin !== location.origin || (u.pathname === location.pathname && u.search === location.search && u.hash)) return;
    if (a.closest(".menuwrap li > ul, [onclick], [data-x], [data-i2pg], [data-i2accio], [data-i2close], .i2-pop, .inc-layer, .modal, .popup") || a.hasAttribute("onclick")) return;
    e.preventDefault();
    H.classList.add("i2-leave");
    setTimeout(function () { location.assign(u.href); }, 150);
  });
  addEventListener("pageshow", function (e) { if (e.persisted) H.classList.remove("i2-leave", "i2-veil"); });
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy)/i.test(location.search)) return;
  H.classList.add("inc-locked");
  var css = document.createElement("style");
  css.textContent =
    "html.inc-locked,html.inc-locked body{overflow:hidden!important;background:#060505!important}" +
    "html.inc-locked body>*:not(#inc-gate){display:none!important}" +
    "#inc-gate{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;padding:24px;background:radial-gradient(80% 70% at 70% 20%,#1c1813,#0b0a09 60%,#050404);color:#f1e7cf;font-family:'EB Garamond',Georgia,serif;text-align:center}" +
    "#inc-gate .m{position:absolute;right:16%;top:12%;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 42% 40%,#fbf3dc,#e8dab6 60%,#c9b78f);box-shadow:0 0 90px 26px rgba(241,230,201,.14)}" +
    "#inc-gate .k{position:relative;color:#b7a585;font:400 12px/1.3 'IM Fell English SC',Georgia,serif;letter-spacing:.3em;text-transform:uppercase}" +
    "#inc-gate h1{position:relative;margin:14px 0 0;font:700 clamp(48px,8vw,120px)/.86 'Kalnia','Bodoni Moda',Georgia,serif;text-transform:uppercase}" +
    "#inc-gate p{position:relative;max-width:560px;margin:18px auto 0;color:#ddd0b2;font:italic 400 20px/1.45 'IM Fell English',Georgia,serif}" +
    "#inc-gate nav{position:relative;display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:28px}" +
    "#inc-gate a{display:inline-flex;align-items:center;height:46px;padding:0 24px;border:1px solid rgba(241,231,207,.4);border-radius:999px;color:#f1e7cf;font:400 12px/1 'IM Fell English SC',Georgia,serif;letter-spacing:.24em;text-decoration:none;text-transform:uppercase}" +
    "#inc-gate a:first-child{background:#f1e7cf;border-color:#f1e7cf;color:#13110f}";
  document.head.appendChild(css);
  function gate() {
    if (document.getElementById("inc-gate")) return;
    var g = document.createElement("div");
    g.id = "inc-gate";
    g.innerHTML = '<i class="m"></i><div><span class="k">Gran Bretagna magica · inverno 1986</span><h1>Incantatio</h1><p>Il castello per ora apre le porte solo a chi ha già un posto a tavola. Se ce l’hai, entra.</p><nav><a href="/?act=Login">Entra</a><a href="/?act=Reg">Chiedi un posto</a></nav></div>';
    document.body.appendChild(g);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", gate); else gate();
})();
