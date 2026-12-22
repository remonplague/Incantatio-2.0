/* Incantatio 2.0 «I Doni» · versione per telefono (ForumFree Mobile)
   Caricato dal riquadro «Codice HTML sotto il logo» del pannello Mobile/App.
   Fa sul telefono quello che la skin fa sul computer, in piccolo:
   testata col marchio e la data di gioco, l'atlante dei luoghi in prima pagina,
   la foto del luogo col tempo che fa, i personaggi al posto del codice [pg:N],
   le schede leggibili e «Scrivi come» nelle risposte. */
(function () {
  "use strict";
  if (window.__i2m) return;
  window.__i2m = 1;
  var d = document, H = d.documentElement, B = d.body;
  if (!B) return;
  var S = {
    bacheca: "65116940", manuale: "65123332", schedario: "65123333", approvate: "65123334",
    cimitero: "65123335", png: "65123336", cercasi: "65123337", platonici: "65116941",
    romantici: "65123515", famiglia: "65123516", nemici: "65123517", alleanze: "65116942",
    chiacchiere: "65123355", giochi: "65123356", concluse: "65123357"
  };
  var PLACES = {
    "65123338": ["hogwarts", "1660991001601-6d89b1ec3bf2", "Sette piani, centoquarantadue scalinate e ritratti che non tacciono mai."],
    "65123518": ["hogwarts", "1648234056158-6f3304f2115a", "Il soffitto incantato, le quattro tavolate, la colazione con i gufi."],
    "65123519": ["hogwarts", "1680552606273-d427f312a32e", "Lezioni, punizioni e passaggi segreti dietro gli arazzi."],
    "65123520": ["hogwarts", "1759732419233-5b84c4cb5a9c", "Madama Pince sorveglia. Il Reparto Proibito aspetta."],
    "65123521": ["hogwarts", "1653139463407-fb2dc2bf45b3", "La Torre di Astronomia, la Guferia, le segrete e le cucine."],
    "65123522": ["hogwarts", "1758654859923-339c0f2f925e", "L’infermeria, gli uffici dei professori e lo studio del Preside."],
    "65123339": ["hogwarts", "1603039531759-1a1bbe4f9f94", "Parole d’ordine, camini accesi e baldacchini."],
    "65123523": ["hogwarts", "1521022969448-49639904ed7b", "Dietro la Signora Grassa: poltrone sfondate e un fuoco che non si spegne."],
    "65123524": ["hogwarts", "1604957193324-4779143b847e", "Vicino alle cucine, tra botti di legno e piante rampicanti."],
    "65123525": ["hogwarts", "1531988042231-d39a9cc12a9a", "Un indovinello al posto della parola d’ordine."],
    "65123526": ["hogwarts", "1640085461451-e3dc47415dd1", "Sotto il Lago Nero: luce d’acqua e silenzio."],
    "65123340": ["hogwarts", "1612252385118-94cb48e879dd", "Dal pontile si vedono le luci del castello riflesse nell’acqua nera."],
    "65123527": ["hogwarts", "1728767590561-34a7545e1d1a", "Tribune di legno, anelli alti cinquanta piedi, allenamenti all’alba."],
    "65123528": ["hogwarts", "1672327459225-a86947be9ba5", "Mandragole, Tentacula Velenosa e terra sotto le unghie."],
    "65123529": ["hogwarts", "1790163088045-44719e14dcac", "Tè forte, biscotti duri e qualche uovo che non dovrebbe esserci."],
    "65123341": ["hogwarts", "1641667838410-b257ca266e38", "Proibita per un motivo, e quel motivo ti sta guardando."],
    "65123342": ["hogwarts", "1734942416345-ed84ae363c5e", "L’unico villaggio interamente magico della Gran Bretagna."],
    "65123530": ["hogwarts", "1558210598-89ba75b1724e", "Burrobirra calda, vetri appannati e Madama Rosmerta al bancone."],
    "65123531": ["hogwarts", "1774645270634-8b45b3aa3ca8", "Un locale buio dove nessuno fa domande."],
    "65123532": ["hogwarts", "1548465557-b33c4e98cbe9", "Mielandia, Zonko, Scrivenshaft e l’ufficio postale."],
    "65123533": ["hogwarts", "1603460156637-2e50048441d1", "La casa più infestata di Gran Bretagna, dicono."],
    "65123343": ["londra", "1588099631365-aacc6480737b", "Il pub che i Babbani non vedono, anche quando ci passano davanti."],
    "65123344": ["londra", "1590929034342-fd0eb9c97fdd", "Tre mattoni in su, due di lato: e la strada si apre."],
    "65123534": ["londra", "1582139329536-e7284fece509", "Folletti, carrelli e camere blindate sotto Londra."],
    "65123535": ["londra", "1719193939347-c99a10f07502", "Olivander, Madama McClan, il Ghirigoro, il Serraglio Stregato."],
    "65123345": ["londra", "1710078379105-c1383855c61e", "Qui le domande costano care, e le risposte di più."],
    "65123346": ["londra", "1563219125-1db796e20ff2", "Dieci livelli sotto Whitehall. Si prega di dichiarare la bacchetta."],
    "65123536": ["londra", "1714686513923-15494ae02180", "La Fontana dei Magici Fratelli e i camini dei funzionari."],
    "65123537": ["londra", "1573575536645-051d14056400", "Auror, Wizengamot e Ufficio per l’Uso Improprio della Magia."],
    "65123538": ["londra", "1511406361295-0a1ff814c0ce", "Gli Indicibili non parlano del loro lavoro. Nemmeno a cena."],
    "65123347": ["londra", "1759731748641-d19f9528d126", "Si entra da una vetrina chiusa per restauro. Si esce, di solito, guariti."],
    "65123539": ["britannia", "1720551551834-aeef0718bc75", "King’s Cross, il muro tra il nove e il dieci, l’Espresso per Hogwarts."],
    "65123348": ["britannia", "1670620800615-4225fe6ecb75", "Case storte, gnomi nell’orto e vicini che sanno tutto."],
    "65123540": ["britannia", "1578301996581-bf7caec556c0", "Villette babbane, cottage e manieri di famiglia."],
    "65123349": ["britannia", "1527675504868-9b014a3dacb6", "Lande, laghi e castelli in rovina: lo spazio che i Babbani non guardano mai."],
    "65123350": ["britannia", "1622925674184-4763fb11c8de", "Il mare sbatte, il freddo entra nelle ossa, e qualcuno ricorda tutto."],
    "65123351": ["babbano", "1619543204815-b3c2457e258f", "Walkman nelle orecchie, mantello nella borsa: è il 1986."],
    "65123352": ["babbano", "1775676143387-4c20f39c0f3c", "Moli, periferie e città di mattoni rossi."],
    "65123353": ["estero", "1600623471616-8c1966c91ff6", "Beauxbatons, Durmstrang e i salotti magici del continente."],
    "65123354": ["estero", "1779293109173-a5c9a0f71273", "Ilvermorny, Uagadou, Mahoutokoro: il mondo è grande."]
  };
  var AREAS = {
    hogwarts: { n: "Hogwarts", s: "Scuola di Magia e Stregoneria", cat: "c65123338", img: "1660991001601-6d89b1ec3bf2", num: "I" },
    londra: { n: "Londra magica", s: "Diagon Alley, il Ministero, San Mungo", cat: "c65123343", img: "1590929034342-fd0eb9c97fdd", num: "II" },
    britannia: { n: "Gran Bretagna", s: "Villaggi, brughiere, il treno e Azkaban", cat: "c65123539", img: "1527675504868-9b014a3dacb6", num: "III" },
    babbano: { n: "Il mondo babbano", s: "Dove la magia passa inosservata", cat: "c65123351", img: "1619543204815-b3c2457e258f", num: "IV" },
    estero: { n: "Oltre la Manica", s: "Le scuole e i ministeri del mondo", cat: "c65123353", img: "1600623471616-8c1966c91ff6", num: "V" }
  };
  var OFF = {
    "65116940": ["1543549790-8b5f4a028cfb", "Annunci, eventi, assenze. E chi arriva si presenta."],
    "65123332": ["1521920592574-49e0b121c964", "Regole, storia e magia: da leggere prima del primo incantesimo."],
    "65123333": ["1544383835-bda2bc66a55d", "Ogni strega e ogni mago, schedati in ordine."],
    "65123334": ["1641477176034-1a3e10c343a8", "Il sigillo è di cera, l’approvazione è per sempre."],
    "65123335": ["1601922046210-41e129a3e64a", "Le schede restano. I ritratti tacciono."],
    "65123336": ["1615400014497-55726234cccb", "Professori, funzionari, comparse: le voci dello staff."],
    "65123337": ["1447069387593-a5de0862481e", "Piccoli annunci, grandi legami."],
    "65123355": ["1594631252845-29fc4cc8cde9", "Due chiacchiere davanti al fuoco, fuori dal personaggio."],
    "65123356": ["1596507457972-0ab33221e1cf", "Contest, giochi e sfide tra giocatori."],
    "65116942": ["1609587415882-97552f39c6c2", "Ogni porta ha la sua chiave."],
    "65123357": ["1535905557558-afc4877a26fc", "Le giocate finite, rilegate e messe in biblioteca."]
  };
  var YEARS = 40;
  var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  function q(s, r) { return (r || d).querySelector(s); }
  function qa(s, r) { return [].slice.call((r || d).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fold(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, " ").replace(/\s+/g, " ").trim(); }
  function PH(id, w) { return "https://images.unsplash.com/photo-" + id + "?w=" + (w || 900) + "&q=60&auto=format&fit=crop"; }
  function param(k) { var m = location.search.match(new RegExp("[?&]" + k + "=([^&#]*)", "i")); return m ? decodeURIComponent(m[1]) : ""; }
  function el(tag, cls, html) { var e = d.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function ls(k, v) {
    try {
      if (v === undefined) { var x = localStorage.getItem("i2m:" + k); return x ? JSON.parse(x) : null; }
      if (v === null) localStorage.removeItem("i2m:" + k); else localStorage.setItem("i2m:" + k, JSON.stringify(v));
    } catch (e) { return null; }
  }
  function safe(fn) { try { fn(); } catch (e) { if (window.console) console.warn("[Incantatio mobile]", e); } }
  function api(u) { return fetch(u + (u.indexOf("?") > -1 ? "&" : "?") + "cookie=1", { credentials: "same-origin" }).then(function (r) { if (!r.ok) throw new Error("api " + r.status); return r.json(); }); }
  function unHtml(h) {
    var s = String(h || "")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<(b|strong)\b[^>]*>/gi, "[b]").replace(/<\/(b|strong)>/gi, "[/b]")
      .replace(/<img [^>]*src="([^"]+)"[^>]*>/gi, " $1 ")
      .replace(/<a [^>]*href="([^"]+)"[^>]*>[\s\S]*?<\/a>/gi, function (m, u) { return u.replace(/&amp;/g, "&"); })
      .replace(/<\/(p|div|li)>/gi, "\n")
      .replace(/<[^>]+>/g, "");
    var t = d.createElement("textarea");
    t.innerHTML = s;
    return t.value;
  }

  var FID = (B.className.match(/(?:^|\s)f(\d+)(?:\s|$)/) || [])[1] || param("f");
  var GAME = !!PLACES[FID];
  var SHEETS = {}; SHEETS[S.approvate] = 1; SHEETS[S.png] = 1; SHEETS[S.cimitero] = 1; SHEETS[S.schedario] = 1;
  H.classList.add("i2m");
  if (GAME) B.classList.add("i2m-game");
  if (SHEETS[FID]) B.classList.add("i2m-sheets");

  /* ---------- il tempo, l'ora, la luna ---------- */
  function today() { var n = new Date(); return new Date(n.getFullYear() - YEARS, n.getMonth(), n.getDate(), n.getHours()); }
  function tod() {
    var h = new Date().getHours();
    return h < 5 ? ["notte", "notte fonda"] : h < 11 ? ["mattina", "mattina"] : h < 14 ? ["giorno", "mezzogiorno"] : h < 18 ? ["pomeriggio", "pomeriggio"] : h < 22 ? ["sera", "sera"] : ["notte", "notte"];
  }
  function moon() {
    var ref = Date.UTC(2000, 0, 6, 18, 14), len = 29.530588853, age = (((Date.now() - ref) / 864e5) % len + len) % len;
    var names = ["Luna nuova", "Luna crescente", "Primo quarto", "Gibbosa crescente", "Luna piena", "Gibbosa calante", "Ultimo quarto", "Luna calante"];
    return names[Math.floor((age / len) * 8 + 0.5) % 8];
  }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return Math.abs(h); }
  var INDOOR = /sala grande|aule|biblioteca|torri e|infermeria|sale comuni|torre di|sala comune|sotterranei|capanna|tre manici|testa di porco|botteghe|paiolo|gringott|ministero|atrium|applicazione|ufficio misteri|san mungo|case e dimore|stamberga/;
  var WX = {
    neve: ["Nevica", "Fuori nevica, dentro il fuoco"], nebbia: ["Nebbia bassa", "Fuori c'è nebbia"], pioggia: ["Piove, e non smette", "Fuori piove"],
    sereno: ["Cielo limpido, gelo", "Fuori è sereno"], coperto: ["Cielo grigio", "Fuori è grigio"], sole: ["Sole pallido", "Fuori c'è il sole"]
  };
  function weather(f, name) {
    var t = today(), a = (PLACES[f] || [])[0] || "hogwarts", m = t.getMonth(), winter = m === 11 || m <= 1, spring = m >= 2 && m <= 4;
    var L = a === "londra" || a === "babbano" ? (winter ? ["pioggia", "nebbia", "coperto", "pioggia"] : ["pioggia", "coperto", "sole", "nebbia"])
      : a === "estero" ? (winter ? ["neve", "sereno", "coperto"] : ["sole", "sereno", "coperto"])
      : (winter ? ["neve", "neve", "nebbia", "sereno"] : spring ? ["pioggia", "sole", "coperto", "nebbia"] : ["sole", "sereno", "coperto", "pioggia"]);
    var k = L[hash(a + t.getFullYear() + "-" + m + "-" + t.getDate()) % L.length], inside = INDOOR.test(fold(name));
    return { k: k, inside: inside, t: WX[k][inside ? 1 : 0] };
  }
  function gameDate() { var t = today(); return t.getDate() + " " + MESI[t.getMonth()] + " " + t.getFullYear(); }

  /* ---------- la testata ---------- */
  var MARK = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 8 92 86H8Z M50 8v78"/><circle cx="50" cy="59" r="25.8"/></svg>';
  function header() {
    var h = q("header.header");
    if (!h || q(".i2m-brand", h)) return;
    h.insertAdjacentHTML("afterbegin", '<a class="i2m-brand" href="/">' + MARK + '<span><b>Incantatio</b><small>' + gameDate() + " · " + tod()[1] + "</small></span></a>");
  }

  /* ---------- prima pagina: l'atlante ---------- */
  function home() {
    if (B.id !== "board") return;
    var board = q("ul.list-group.board");
    if (!board || board.getAttribute("data-i2m")) return;
    board.setAttribute("data-i2m", "1");
    var t = today(), hero = el("section", "i2m-hero",
      '<small>Gioco di ruolo a forum · Gran Bretagna magica</small><h1>Incantatio</h1>' +
      "<p>Cinque anni dopo quella notte di Halloween. Il mondo magico ha ricominciato a vivere, e fa finta di non avere più paura.</p>" +
      '<div class="i2m-chips"><span>' + gameDate() + "</span><span>" + esc(moon()) + "</span></div>" +
      '<div class="i2m-cta"><a href="#i2m-atlas">Entra nel castello</a><a href="/?f=' + S.manuale + '">Il Manuale</a></div>');
    var tag = q(".list-group.tagboard");
    board.parentNode.insertBefore(hero, tag && tag.parentNode === board.parentNode ? tag : board);
    board.id = board.id || "i2m-atlas";
    var byCat = {};
    Object.keys(AREAS).forEach(function (k) { byCat[AREAS[k].cat.slice(1)] = k; });
    qa(":scope > li.group-section", board).forEach(function (g) {
      var c = (g.className.match(/gs(\d+)/) || [])[1], k = byCat[c];
      if (!k) { g.classList.add("i2m-gs-off"); return; }
      var a = AREAS[k];
      g.classList.add("i2m-area");
      g.innerHTML = '<span class="ph" style="background-image:url(\'' + PH(a.img, 900) + '\')"></span><span class="n">' + esc(a.num) + '</span><span class="t"><b>' + esc(a.n) + "</b><small>" + esc(a.s) + "</small></span>";
    });
    qa(":scope > li[id^=f]", board).forEach(function (li) {
      var id = li.id.slice(1), p = PLACES[id], o = OFF[id], img = p ? p[1] : o ? o[0] : "";
      if (img && !q(".i2m-ph", li)) li.insertAdjacentHTML("afterbegin", '<span class="i2m-ph" style="background-image:url(\'' + PH(img, 500) + "')\"></span>");
      if (p) li.classList.add("i2m-place");
      var ds = q("h4.desc", li);
      if (ds && !ds.textContent.trim() && (p || o)) ds.textContent = p ? p[2] : o[1];
    });
  }

  /* ---------- la testata di una sezione o di una giocata ---------- */
  function band() {
    var top = q("ul.list-group.forum > li.top, ul.list-group.topic > li.top, ul.group-subsections > li.title");
    if (!top || q(".i2m-band")) return;
    var isTopic = B.id === "topic", p = PLACES[FID], o = OFF[FID];
    var name = "";
    var st = q(".title strong", top) || q("strong", top);
    if (st) name = st.textContent.trim();
    var sub = "";
    if (isTopic) { var sd = q(".title .desc", top); if (sd) sub = sd.textContent.replace(/^\s*,\s*/, ""); }
    else if (p) sub = p[2]; else if (o) sub = o[1];
    var img = p ? p[1] : o ? o[0] : "";
    var chips = "";
    if (p && !isTopic) {
      var w = weather(FID, name);
      chips = '<div class="i2m-chips"><span>' + gameDate() + " · " + tod()[1] + "</span><span>" + esc(w.t) + "</span><span>" + esc(moon()) + "</span></div>";
      B.classList.add("wx-" + (w.inside ? "fuoco" : w.k));
    }
    var b = el("div", "i2m-band" + (img ? " has-ph" : ""),
      (img ? '<div class="ph" style="background-image:url(\'' + PH(img, 900) + "')\"></div>" : "") + '<div class="wx"></div>' +
      '<div class="in"><small>' + (p ? esc((AREAS[p[0]] || {}).n || "") : isTopic ? "Discussione" : "Incantatio") + "</small><h1>" + esc(name) + "</h1>" + (sub ? "<p>" + esc(sub) + "</p>" : "") + chips + "</div>");
    var list = top.parentNode;
    list.parentNode.insertBefore(b, list);
    if (st) top.classList.add("i2m-hidetitle");
  }

  /* ---------- i personaggi: dal codice [pg:N] alla scheda ---------- */
  var FIELDS = {
    nome: "nome", "nome completo": "nome", ritratto: "ritratto", immagine: "ritratto", avatar: "ritratto", soprannome: "alias", alias: "alias",
    casa: "casa", ruolo: "ruolo", anno: "anno", occupazione: "occupazione", lavoro: "occupazione", sangue: "sangue", eta: "eta", residenza: "residenza",
    disciplina: "disciplina", archetipo: "archetipo", bilancia: "bilancia", bacchetta: "bacchetta", patronus: "patronus", molliccio: "molliccio",
    amortentia: "amortentia", citazione: "citazione", motto: "citazione", volto: "volto", "interpretato da": "player", giocatore: "player",
    sapere: "sapere", doti: "doti", borsellino: "borsellino", inventario: "inventario", stress: "stress", traumi: "traumi", ferite: "ferite",
    studiare: "studiare", scrutare: "scrutare", rintracciare: "rintracciare", preparare: "preparare", duellare: "duellare", sgattaiolare: "sgattaiolare",
    destreggiarsi: "destreggiarsi", scardinare: "scardinare", percepire: "percepire", imporsi: "imporsi", frequentare: "frequentare", convincere: "convincere"
  };
  function parseSheet(raw) {
    var c = { secs: [] }, cur = null;
    String(raw || "").replace(/\r/g, "").split("\n").forEach(function (ln) {
      var h = ln.match(/^\s*\[b\]\s*([^\[\]]{2,40}?)\s*\[\/b\]\s*:?\s*$/i);
      if (h) { cur = [h[1].trim(), []]; c.secs.push(cur); return; }
      if (cur) { cur[1].push(ln); return; }
      var m = ln.match(/^\s*([^:\n]{2,32}?)\s*:\s*(.*)$/);
      if (m) { var k = FIELDS[fold(m[1]).replace(/[^a-z ]/g, "").trim()]; if (k && !c[k]) c[k] = m[2].replace(/\[\/?b\]/g, "").trim(); }
    });
    c.secs.forEach(function (s) { s[1] = s[1].join("\n").replace(/^\s+|\s+$/g, ""); });
    if (c.ritratto) c.ritratto = (c.ritratto.match(/https?:\/\/\S+/) || [""])[0];
    return c;
  }
  var PG = {};
  function pgInfo(t) {
    if (PG[t]) return PG[t];
    var c = ls("pg" + t);
    if (c && Date.now() - c.at < 6 * 36e5) return (PG[t] = Promise.resolve(c));
    PG[t] = api("/api.php?t=" + t).then(function (j) {
      var m = (j.messages || [])[0], s = m ? parseSheet(unHtml(m.content)) : {};
      var o = { at: Date.now(), n: s.nome || (j.info && j.info.title) || "", p: s.ritratto || "", c: s.casa || "", r: s.occupazione || s.ruolo || "", d: s.disciplina || "" };
      ls("pg" + t, o);
      return o;
    }).catch(function () { return c || { n: "" }; });
    return PG[t];
  }
  var HOUSE = { grifondoro: "#8b2a22", serpeverde: "#24573f", corvonero: "#2b4a80", tassorosso: "#c0952f" };
  function houseColor(c) { return HOUSE[fold(c).split(/[\s,(]/)[0]] || ""; }
  function posts() {
    if (B.id !== "topic") return;
    qa("li.post").forEach(function (li) {
      if (li.getAttribute("data-i2m")) return;
      li.setAttribute("data-i2m", "1");
      var td = q("table.color td", li);
      if (!td) return;
      /* il codice [pg:N] in cima al messaggio */
      var first = td.firstChild;
      while (first && first.nodeType === 3 && !first.nodeValue.trim()) first = first.nextSibling;
      var m = first && first.nodeType === 3 && first.nodeValue.match(/^\s*\[pg[:=](\d+)\]\s*/i);
      if (m) {
        first.nodeValue = first.nodeValue.slice(m[0].length);
        var nx = first.nextSibling;
        if (!first.nodeValue.trim() && nx && nx.nodeName === "BR") nx.parentNode.removeChild(nx);
        var t = m[1], det = q(".details", li);
        li.classList.add("i2m-pg");
        pgInfo(t).then(function (o) {
          if (!det || !o || !o.n) return;
          var av = q(".avatar img", det), nick = q("a.nick", det), grp = q(".group", det), acc = nick ? nick.textContent.trim() : "";
          if (av && o.p) { av.src = o.p; av.removeAttribute("srcset"); }
          else if (av) { var sp = av.closest(".avatar"); sp.classList.add("i2m-noface"); sp.setAttribute("data-i", o.n.charAt(0)); }
          if (nick) { nick.textContent = o.n; nick.setAttribute("href", "/?t=" + t); }
          if (grp) grp.textContent = [o.c, acc ? "di " + acc : ""].filter(Boolean).join(" · ");
          var col = houseColor(o.c);
          if (col) det.style.setProperty("--hc", col);
        });
      }
      /* il capolettera nei messaggi di gioco */
      if (GAME) td.classList.add("i2m-prose");
    });
  }

  /* ---------- la scheda del personaggio ---------- */
  var ACTS = [["Intuito", ["studiare", "scrutare", "rintracciare", "preparare"]], ["Prontezza", ["duellare", "sgattaiolare", "destreggiarsi", "scardinare"]], ["Volontà", ["percepire", "imporsi", "frequentare", "convincere"]]];
  function sheet() {
    if (B.id !== "topic" || !SHEETS[FID]) return;
    var li = q("li.post"), td = li && q("table.color td", li);
    if (!td || td.getAttribute("data-i2m-sheet")) return;
    var raw = unHtml(td.innerHTML), c = parseSheet(raw);
    if (!c.nome && !c.casa && !c.disciplina) return;
    td.setAttribute("data-i2m-sheet", "1");
    var col = houseColor(c.casa);
    var cap = function (s) { s = String(s || ""); return s.charAt(0).toUpperCase() + s.slice(1); };
    var sub = [c.alias ? "“" + c.alias + "”" : "", /^\d+$/.test(c.anno || "") ? c.anno + "º anno" : c.anno, c.occupazione || c.ruolo].filter(Boolean).join(" · ");
    var facts = [["Casa", c.casa], ["Sangue", c.sangue], ["Età", c.eta], ["Residenza", c.residenza], ["Bacchetta", c.bacchetta], ["Patronus", c.patronus], ["Molliccio", c.molliccio], ["Amortentia", c.amortentia], ["Doti", c.doti], ["Sapere", c.sapere], ["Borsellino", c.borsellino], ["Inventario", c.inventario], ["Volto", c.volto], ["Interpretato da", c.player]]
      .filter(function (f) { return f[1] && !/^da indicare$/i.test(f[1]); });
    var dots = function (v) { var n = Math.max(0, Math.min(4, parseInt(v, 10) || 0)), s = ""; for (var i = 0; i < 4; i++) s += "<i" + (i < n ? ' class="on"' : "") + "></i>"; return s; };
    var acts = ACTS.map(function (g) {
      return "<div><b>" + g[0] + "</b>" + g[1].map(function (k) { return '<span><em>' + cap(k) + "</em><span class=\"dt\">" + dots(c[k]) + "</span></span>"; }).join("") + "</div>";
    }).join("");
    var hasActs = ACTS.some(function (g) { return g[1].some(function (k) { return c[k] != null; }); });
    var html = '<div class="i2m-sheet"' + (col ? ' style="--hc:' + col + '"' : "") + ">" +
      '<div class="hd">' + (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="">' : '<span class="nf">' + esc((c.nome || "?").charAt(0)) + "</span>") +
      "<div><h2>" + esc(c.nome || "") + "</h2>" + (sub ? "<p>" + esc(sub) + "</p>" : "") +
      '<div class="tags">' + [c.casa, c.disciplina, c.archetipo].filter(Boolean).map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</div></div></div>" +
      (c.citazione ? '<blockquote>«' + esc(c.citazione.replace(/^[«"“]|[»"”]$/g, "")) + "»</blockquote>" : "") +
      (hasActs ? '<div class="acts">' + acts + "</div>" + ((c.stress || c.bilancia) ? '<p class="st">' + [c.stress ? "Stress " + esc(c.stress) : "", c.bilancia ? "Bilancia " + esc(c.bilancia) : "", c.traumi && !/nessun/i.test(c.traumi) ? "Traumi: " + esc(c.traumi) : ""].filter(Boolean).join(" · ") + "</p>" : "") : "") +
      (facts.length ? "<dl>" + facts.map(function (f) { return "<div><dt>" + f[0] + "</dt><dd>" + esc(f[1]) + "</dd></div>"; }).join("") + "</dl>" : "") +
      c.secs.map(function (s, i) { return "<details" + (i === 0 ? " open" : "") + "><summary>" + esc(s[0]) + "</summary><div>" + esc(s[1]).replace(/\n/g, "<br>") + "</div></details>"; }).join("") +
      "</div>";
    var wrap = el("div", "i2m-sheet-wrap", html);
    td.style.display = "none";
    td.parentNode.insertBefore(el("td", "i2m-sheet-td"), td).appendChild(wrap);
  }

  /* ---------- «Scrivi come»: il personaggio nelle risposte di gioco ---------- */
  function myId() {
    var a = q("#Left .user_details a.nickname, .user_details a[href*='MID=']");
    var m = a && (a.getAttribute("href") || "").match(/MID=(\d+)/i);
    return m ? m[1] : "";
  }
  function mine(mid) {
    var c = ls("mine" + mid);
    if (c && c.l && c.l.length && Date.now() - c.at < 30 * 6e4) return Promise.resolve(c.l);
    return Promise.all([S.approvate, S.png].map(function (f) { return api("/api.php?f=" + f).then(function (j) { return j.threads || []; }).catch(function () { return []; }); }))
      .then(function (r) {
        var l = [];
        r.forEach(function (x) { x.forEach(function (t) { var s = t.info && t.info.start; if (s && String(s.id) === String(mid) && !t.pinned) l.push([String(t.id), t.title]); }); });
        if (l.length) ls("mine" + mid, { at: Date.now(), l: l });
        return l;
      });
  }
  function writeAs() {
    if (!GAME) return;
    var tas = qa("textarea[name=Post]");
    if (!tas.length) return;
    var mid = myId();
    if (!mid) return;
    mine(mid).then(function (l) {
      if (!l.length) return;
      var cur = ls("cur") || l[0][0];
      tas.forEach(function (ta) {
        var form = ta.form;
        if (!form || q(".i2m-who", form)) return;
        var box = el("label", "i2m-who", "<span>Scrivi come</span><select>" + l.map(function (p) { return '<option value="' + esc(p[0]) + '"' + (p[0] === cur ? " selected" : "") + ">" + esc(p[1]) + "</option>"; }).join("") + '<option value=""' + (cur === "none" ? " selected" : "") + '>Nessun personaggio</option></select>');
        ta.parentNode.insertBefore(box, ta);
        var sel = q("select", box);
        sel.addEventListener("change", function () { ls("cur", sel.value || "none"); });
        var stamp = function () {
          var v = ta.value.replace(/^\s*\[pg[:=]\d+\]\s*\n?/i, "");
          ta.value = sel.value ? "[pg:" + sel.value + "]\n" + v : v;
        };
        form.addEventListener("submit", stamp, true);
        qa("#send-button, input[type=submit], button[type=submit]", form).forEach(function (b) { b.addEventListener("click", stamp, true); });
      });
    });
  }

  /* ---------- il profilo: i personaggi del giocatore ---------- */
  function profile() {
    if (B.id !== "profile") return;
    var mid = (B.className.match(/(?:^|\s)mid(\d+)(?:\s|$)/) || [])[1] || param("MID");
    var h = q("header.header");
    if (!mid || !h || q(".i2m-pgs")) return;
    var box = el("section", "i2m-pgs", '<h2>I personaggi</h2><div class="g"></div>');
    h.parentNode.insertBefore(box, h.nextSibling);
    mine(mid).then(function (l) {
      var g = q(".g", box);
      if (!l.length) { g.innerHTML = '<p class="none">Nessuna scheda approvata, per ora.</p>'; return; }
      g.innerHTML = l.map(function (p) { return '<a href="/?t=' + esc(p[0]) + '" data-t="' + esc(p[0]) + '"><span class="f"><i>' + esc(p[1].charAt(0)) + "</i></span><b>" + esc(p[1]) + "</b><small></small></a>"; }).join("");
      l.forEach(function (p) {
        pgInfo(p[0]).then(function (o) {
          var a = q('a[data-t="' + p[0] + '"]', g);
          if (!a || !o) return;
          if (o.p) q(".f", a).innerHTML = '<img src="' + esc(o.p) + '" alt="" loading="lazy">';
          q("small", a).textContent = [o.c, o.d].filter(Boolean).join(" · ");
          var col = houseColor(o.c);
          if (col) a.style.setProperty("--hc", col);
        });
      });
    });
  }

  /* ---------- via ---------- */
  function run() {
    safe(header);
    safe(home);
    safe(band);
    safe(sheet);
    safe(posts);
    safe(writeAs);
    safe(profile);
    B.classList.add("i2m-ready");
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", run); else run();
})();
