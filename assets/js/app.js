(function () {
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c];
    });
  }
  var N = "221705032026",
    $ = function (i) {
      return document.getElementById(i);
    },
    nz = function (s) {
      return s
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
    };
  var V = [
    {
      i: "web",
      c: "d",
      t: "Création de sites web",
      p: "Sites vitrines, boutiques en ligne et landing pages rapides, adaptés au mobile et optimisés pour le référencement.",
      g: ["Vitrine", "E-commerce", "Landing page", "SEO", "Hébergement"],
      n: "votre activité, le nombre de pages souhaité, et si vous avez déjà un logo, un nom de domaine et des textes",
      k: /site|web|vitrine|commerce|boutique|landing|seo|domaine|heberg|en ligne/g,
      s: "M4 8h40v30H4zM4 16h40M16 44h16",
    },
    {
      i: "app",
      c: "d",
      t: "Applications et logiciels",
      p: "Applications web et mobiles, outils de gestion et tableaux de bord sur mesure.",
      g: ["Web app", "Mobile", "Gestion", "Dashboards"],
      n: "le problème à résoudre, les utilisateurs concernés et les fonctions essentielles",
      k: /app|logiciel|gestion|dashboard|tableau de bord|plateforme|mobile|reservation/g,
      s: "M14 4h20v40H14zM21 38h6",
    },
    {
      i: "qr",
      c: "d",
      t: "Menus QR et catalogues",
      p: "Menus, cartes d’hôtel et catalogues consultables par QR code, que vous modifiez en direct. Le QR imprimé ne change jamais.",
      g: ["Menus QR", "FR · EN · AR", "Room service", "Catalogues"],
      n: "votre carte (plats, prix, photos), les langues voulues et les supports à imprimer (chevalets, plaques gravées, porte-menus)",
      k: /menu|\bqr\b|restaurant|hotel|catalogue|room|plat/g,
      s: "M6 6h14v14H6zM28 6h14v14H28zM6 28h14v14H6zM28 28h6v6h-6zM38 38h4",
    },
    {
      i: "bot",
      c: "d",
      t: "Chatbots et automatisation",
      p: "Assistants pour votre site et WhatsApp qui répondent à vos clients 24h/24.",
      g: ["Chatbot", "WhatsApp Business", "Automatisation", "IA"],
      n: "les questions fréquentes de vos clients, le canal voulu (site, WhatsApp) et ce que le bot doit faire (informer, prendre rendez-vous, commandes)",
      k: /bot|chat|whatsapp|automat|\bia\b|assistant/g,
      s: "M6 14h36v26H6zM24 14V7M18 25v3M30 25v3M18 34h12",
    },
    {
      i: "design",
      c: "d",
      t: "Design et identité visuelle",
      p: "Logo, charte graphique et visuels qui rendent votre marque reconnaissable.",
      g: ["Logo", "Charte", "Réseaux sociaux", "Packaging"],
      n: "le nom de la marque, votre secteur, vos couleurs ou références et les supports à décliner",
      k: /logo|design|identite|charte|graphi|packaging|visuel/g,
      s: "M24 4l6 14 14 6-14 6-6 14-6-14-14-6 14-6z",
    },
    {
      i: "mkt",
      c: "d",
      t: "Marketing digital",
      p: "Réseaux sociaux, publicité en ligne et contenus pour attirer vos clients.",
      g: ["Community management", "Publicités", "Contenus", "Emailing"],
      n: "vos objectifs, vos réseaux actuels et le public visé",
      k: /marketing|reseau|facebook|instagram|tiktok|publicit|\bpub\b|contenu|community|emailing/g,
      s: "M6 40l12-14 8 8 16-22M32 12h10v10",
    },
    {
      i: "gf",
      c: "p",
      t: "Grand format éco-solvant",
      p: "Visibilité maximale, en intérieur comme en extérieur.",
      g: [
        "Vinyles",
        "Bâches",
        "One way",
        "Dos bleu",
        "Kakémonos",
        "Vitrines",
        "Véhicules",
      ],
      n: "les dimensions, le support (bâche, vinyle…), la quantité, intérieur ou extérieur, et votre visuel",
      k: /grand format|bache|vinyle|one way|dos bleu|kakemono|vitrine|vehicule|solvant|affiche/g,
      s: "M14 4h20v34H14zM10 44h28M24 38v6",
    },
    {
      i: "uv",
      c: "p",
      t: "UV et UV DTF",
      p: "Impression directe sur objets et autocollants transfert durables.",
      g: ["Verre", "Métal", "Plastique", "Bois", "Transferts"],
      n: "l’objet à imprimer, sa matière, la quantité et votre visuel",
      k: /\buv\b|verre|metal|plastique|bois|bouteille|transfert/g,
      s: "M20 4h8v8l6 8v22H14V20l6-8zM14 28h20",
    },
    {
      i: "tx",
      c: "p",
      t: "DTF et textile",
      p: "Vos logos sur les vêtements de votre équipe et de vos événements.",
      g: ["T-shirts", "Polos", "Casquettes", "Uniformes", "Tote bags"],
      n: "le type de vêtement, les tailles et quantités, et votre logo",
      k: /dtf|textile|shirt|polo|casquette|uniforme|tote|vetement/g,
      s: "M17 6L6 13l5 8 5-3v24h16V18l5 3 5-8-11-7c-1 4-5 6-7 6s-6-2-7-6z",
    },
    {
      i: "pa",
      c: "p",
      t: "Cartes et papeterie",
      p: "Une première impression soignée dès la remise de la carte.",
      g: ["Cartes PVC", "En-têtes", "Flyers", "Brochures", "Carnets"],
      n: "le type de support, la quantité, le format et les informations à imprimer",
      k: /carte|papeterie|en-?tete|flyer|brochure|carnet|depliant/g,
      s: "M4 12h40v24H4zM11 22h10M11 28h18",
    },
    {
      i: "ob",
      c: "p",
      t: "Objets personnalisés",
      p: "Des cadeaux d’entreprise que vos clients gardent et utilisent.",
      g: ["Tasses", "Tasses magiques", "Agendas", "Stylos", "Clés USB"],
      n: "les objets souhaités, la quantité et votre logo",
      k: /objet|tasse|agenda|stylo|cle usb|cadeau|goodies/g,
      s: "M8 14h24v18a8 8 0 0 1-8 8h-8a8 8 0 0 1-8-8zM32 18h4a5 5 0 0 1 0 10h-4",
    },
    {
      i: "dl",
      c: "p",
      t: "Découpe et lettrage",
      p: "Lettres et formes découpées pour enseignes, vitrines et véhicules.",
      g: ["Lettrages", "Enseignes", "Autocollants", "Tampons"],
      n: "le texte ou la forme, les dimensions et le support (vitrine, mur, véhicule)",
      k: /decoupe|lettrage|enseigne|autocollant|tampon|sticker/g,
      s: "M10 40V10l28 30V10M6 44h36",
    },
  ];
  var byId = function (i) {
    return V.filter(function (v) {
      return v.i === i;
    })[0];
  };
  if (!window.bootstrap)
    document.addEventListener("click", function (e) {
      var b = e.target.closest('[data-bs-toggle="collapse"]');
      if (!b) return;
      var t = document.querySelector(b.getAttribute("data-bs-target"));
      if (!t) return;
      var o = t.classList.toggle("show");
      b.setAttribute("aria-expanded", o);
      var p = t.getAttribute("data-bs-parent");
      if (o && p)
        document.querySelectorAll(p + " .collapse.show").forEach(function (x) {
          if (x !== t) {
            x.classList.remove("show");
            var q = document.querySelector('[data-bs-target="#' + x.id + '"]');
            if (q) q.setAttribute("aria-expanded", "false");
          }
        });
    });
  document.querySelectorAll("#nv a").forEach(function (a) {
    a.addEventListener("click", function () {
      var n = $("nv");
      if (n.classList.contains("show")) {
        n.classList.remove("show");
        document.querySelector(".tg").setAttribute("aria-expanded", "false");
      }
    });
  });
  /* QR décor */
  var g = $("qrg");
  if (g) {
    var Q = 21,
      s = 116 / Q,
      ox = 92,
      oy = 262,
      sd = 7,
      h = "",
      r = function () {
        sd = (sd * 1103515245 + 12345) & 0x7fffffff;
        return sd / 0x7fffffff;
      },
      fn = function (x, y) {
        return (
          (x < 7 && y < 7) || (x >= Q - 7 && y < 7) || (x < 7 && y >= Q - 7)
        );
      };
    for (var y = 0; y < Q; y++)
      for (var x = 0; x < Q; x++) {
        if (!fn(x, y) && r() > 0.52)
          h +=
            '<rect x="' +
            (ox + x * s).toFixed(1) +
            '" y="' +
            (oy + y * s).toFixed(1) +
            '" width="' +
            s.toFixed(1) +
            '" height="' +
            s.toFixed(1) +
            '"/>';
      }
    [
      [0, 0],
      [Q - 7, 0],
      [0, Q - 7],
    ].forEach(function (p) {
      var X = ox + p[0] * s,
        Y = oy + p[1] * s;
      h +=
        '<rect x="' +
        X +
        '" y="' +
        Y +
        '" width="' +
        7 * s +
        '" height="' +
        7 * s +
        '"/><rect x="' +
        (X + s) +
        '" y="' +
        (Y + s) +
        '" width="' +
        5 * s +
        '" height="' +
        5 * s +
        '" fill="#EEF1F8"/><rect x="' +
        (X + 2 * s) +
        '" y="' +
        (Y + 2 * s) +
        '" width="' +
        3 * s +
        '" height="' +
        3 * s +
        '"/>';
    });
    g.innerHTML = h;
  }
  $("lg2").src = $("lg").src;
  /* Rendus dynamiques */
  $("gr").innerHTML = V.map(function (v) {
    return (
      '<article class="svc rv tilt3d ' +
      esc(v.c) +
      '" data-c="' +
      esc(v.c) +
      '"><div class="ic"><svg viewBox="0 0 48 48" width="38" height="38" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
      esc(v.s) +
      '"/></svg></div><h3>' +
      esc(v.t) +
      "</h3><p>" +
      esc(v.p) +
      "</p><ul>" +
      v.g
        .map(function (t) {
          return "<li>" + esc(t) + "</li>";
        })
        .join("") +
      '</ul><button class="lk" type="button" data-a="' +
      esc(v.i) +
      '">Demander à l’assistant →</button></article>'
    );
  }).join("");
  $("mq").innerHTML = V.map(function (v) {
    return "<span>" + esc(v.t) + "</span><span>◆</span>";
  })
    .join("")
    .repeat(2);
  $("fs").innerHTML = V.map(function (v) {
    return '<option value="' + esc(v.i) + '">' + esc(v.t) + "</option>";
  }).join("");
  var F = [
    {
      q: "Puis-je modifier mon menu QR moi-même ?",
      a:
        "Oui. Vous changez prix, plats du jour et ruptures en quelques secondes. Le QR imprimé reste identique : seul le contenu derrière évolue.",
      cat: "qr",
    },
    {
      q: "Quelles langues pour les menus ?",
      a:
        "Français, anglais et arabe, avec photos des plats et allergènes.",
      cat: "qr",
    },
    {
      q: "Comment obtenir un devis ?",
      a:
        "Décrivez votre besoin (service, quantité, dimensions) via le formulaire, WhatsApp ou l’assistant. Vous recevez un devis détaillé.",
      cat: "devis",
    },
    {
      q: "Valide-t-on avant la production ?",
      a:
        "Oui. Vous validez la maquette (bon à tirer) par écrit avant toute production.",
      cat: "web",
    },
    {
      q: "Qui sont vos clients ?",
      a:
        "Hôtels, restaurants, PME, commerces, écoles, universités, associations, organisateurs d’événements et cabinets.",
      cat: "contact",
    },
    {
      q: "Proposez-vous des chatbots WhatsApp ?",
      a:
        "Oui. Nous créons des assistants pour votre site et WhatsApp qui répondent à vos clients 24h/24, en français, anglais ou arabe.",
      cat: "web",
    },
    {
      q: "Quel est le délai de livraison ?",
      a:
        "Le délai dépend de la complexité et des quantités. Il est confirmé dans le devis détaillé avant toute production.",
      cat: "devis",
    },
    {
      q: "Quelles zones couvrez-vous ?",
      a:
        "Nous travaillons principalement au Sénégal et pouvons accompagner des clients francophones à distance.",
      cat: "contact",
    },
  ];

  function renderFAQ() {
    var search = nz($("faq-search").value);
    var cat = document.querySelector(".faq-cats button.active").dataset.cat;
    var html = "";
    F.forEach(function (f, i) {
      var matchCat = cat === "all" || f.cat === cat;
      var matchSearch =
        !search ||
        nz(f.q).indexOf(search) > -1 ||
        nz(f.a).indexOf(search) > -1;
      if (!matchCat || !matchSearch) return;
      html +=
        '<div class="ai" id="faq-item-' +
        i +
        '" data-cat="' +
        esc(f.cat) +
        '"><button type="button" aria-expanded="false" aria-controls="faq-ans-' +
        i +
        '" class="faq-btn">' +
        esc(f.q) +
        '</button><div id="faq-ans-' +
        i +
        '" class="faq-ans" hidden><p>' +
        esc(f.a) +
        "</p></div></div>";
    });
    $("ac").innerHTML = html || '<p class="sr-only">Aucune question ne correspond.</p>';
    function setOpen(b, open) {
      var ans = document.getElementById(b.getAttribute("aria-controls"));
      if (!ans) return;
      b.setAttribute("aria-expanded", open ? "true" : "false");
      if (!ans.animate || matchMedia("(prefers-reduced-motion:reduce)").matches) {
        ans.hidden = !open;
        return;
      }
      if (ans._an) {
        ans._an.cancel();
        ans._an = null;
      }
      if (open) {
        ans.hidden = false;
        ans.style.height = "auto";
        var h = ans.scrollHeight;
        ans.style.height = "";
        ans._an = ans.animate(
          [
            { height: "0px", opacity: 0 },
            { height: h + "px", opacity: 1 },
          ],
          { duration: 320, easing: "cubic-bezier(.22,.75,.25,1)" },
        );
        ans._an.onfinish = function () {
          ans.style.height = "";
        };
      } else {
        var h2 = Math.round(ans.getBoundingClientRect().height) || ans.scrollHeight;
        ans._an = ans.animate(
          [
            { height: h2 + "px", opacity: 1 },
            { height: "0px", opacity: 0 },
          ],
          { duration: 240, easing: "cubic-bezier(.22,.75,.25,1)" },
        );
        ans._an.onfinish = function () {
          ans.hidden = true;
        };
      }
    }
    document.querySelectorAll(".faq-btn").forEach(function (b) {
      b.onclick = function () {
        var expanded = b.getAttribute("aria-expanded") === "true";
        if (!expanded) {
          document.querySelectorAll(".faq-btn").forEach(function (x) {
            if (x !== b && x.getAttribute("aria-expanded") === "true")
              setOpen(x, false);
          });
        }
        setOpen(b, !expanded);
      };
    });
  }

  $("faq-search").addEventListener("input", renderFAQ);
  document.querySelectorAll(".faq-cats button").forEach(function (b) {
    b.onclick = function () {
      document
        .querySelectorAll(".faq-cats button")
        .forEach(function (x) {
          x.classList.remove("active");
          x.setAttribute("aria-pressed", "false");
        });
      b.classList.add("active");
      b.setAttribute("aria-pressed", "true");
      renderFAQ();
    };
  });

  $("btn-faq-chat").onclick = function () {
    openChat(1);
    ci.value = "";
    ci.focus();
  };

  renderFAQ();

  /* --- Démonstration Menu QR interactive --- */
  var QR_ITEMS = [
    { name: "Thieboudienne", price: 3500, cat: "plats", desc: "Riz au poisson, légumes et sauce tomate" },
    { name: "Yassa poulet", price: 3000, cat: "plats", desc: "Poulet mariné aux oignons et citron" },
    { name: "Mafé", price: 3200, cat: "plats", desc: "Sauce d’arachide, viande et riz" },
    { name: "Salade niçoise", price: 2500, cat: "entrees", desc: "Légumes frais, thon et œufs" },
    { name: "Soupe kokoroko", price: 2000, cat: "entrees", desc: "Soupe épicée aux légumes locaux" },
    { name: "Thiakry", price: 1800, cat: "desserts", desc: "Mil, lait caillé et vanille" },
    { name: "Mousse mangue", price: 1500, cat: "desserts", desc: "Mousse légère à la mangue" },
    { name: "Bissap", price: 1000, cat: "boissons", desc: "Jus d’hibiscus glacé" },
    { name: "Jus de gingembre", price: 1200, cat: "boissons", desc: "Boisson tonique au gingembre" },
    { name: "Eau minérale", price: 800, cat: "boissons", desc: "Bouteille 50 cl" },
  ];

  function renderQR(cat) {
    var container = $("qr-items");
    if (!container) return;
    container.innerHTML = "";
    QR_ITEMS.filter(function (i) {
      return cat === "all" || i.cat === cat;
    }).forEach(function (item) {
      var d = document.createElement("div");
      d.className = "qr-item";
      d.innerHTML =
        '<div class="thumb" aria-hidden="true"></div>' +
        '<div class="meta"><div class="name">' +
        esc(item.name) +
        '</div>' +
        '<div class="price">' +
        item.price.toLocaleString() +
        " FCFA</div></div>";
      container.appendChild(d);
    });
    $("qr-updated").textContent = new Date().toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  document.querySelectorAll(".qr-cat").forEach(function (b) {
    b.onclick = function () {
      document.querySelectorAll(".qr-cat").forEach(function (x) {
        x.classList.remove("active");
      });
      b.classList.add("active");
      renderQR(b.dataset.cat);
    };
  });

  $("btn-edit-qr").onclick = function () {
    var name = $("edit-name").value.trim();
    var price = Number($("edit-price").value);
    var cat = $("edit-cat").value;
    if (!name || !price) {
      $("edit-log").textContent = "Veuillez remplir le nom et le prix.";
      return;
    }
    QR_ITEMS.push({ name: name, price: price, cat: cat });
    renderQR(document.querySelector(".qr-cat.active").dataset.cat);
    $("edit-log").textContent =
      "✅ Menu mis à jour : « " + esc(name) + " » ajouté (" + price.toLocaleString() + " FCFA). Le contenu côté client change sans réimprimer le QR.";
    setTimeout(function () {
      $("edit-log").textContent = "";
    }, 5000);
  };

  renderQR("all");

  /* QR code visuel pour la démo (généré côté client, sans bibliothèque) */
  function drawQR(targetId, text, size) {
    var el = $(targetId);
    if (!el) return;
    // Hash simple pour générer un motif déterministe
    var hash = 0;
    for (var k = 0; k < text.length; k++) {
      hash = (hash << 5) - hash + text.charCodeAt(k);
      hash |= 0;
    }
    var n = 21; // modules QR
    var cell = size / n;
    var svg = '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" xmlns="http://www.w3.org/2000/svg">';
    svg += '<rect width="100%" height="100%" fill="#F4F1E8"/>';
    // Finder patterns (coins)
    var finders = [[0, 0], [n - 7, 0], [0, n - 7]];
    finders.forEach(function (f) {
      for (var y = f[1]; y < f[1] + 7; y++) {
        for (var x = f[0]; x < f[0] + 7; x++) {
          var on =
            (y === f[1] || y === f[1] + 6 || x === f[0] || x === f[0] + 6) ||
            (y > f[1] && y < f[1] + 6 && x > f[0] && x < f[0] + 6 &&
              (y === f[1] + 2 || y === f[1] + 4 || x === f[0] + 2 || x === f[0] + 4));
          if (on) {
            svg +=
              '<rect x="' +
              x * cell +
              '" y="' +
              y * cell +
              '" width="' +
              cell +
              '" height="' +
              cell +
              '" fill="#0F1B3D"/>';
          }
        }
      }
    });
    // Modules de données aléatoires déterministes
    for (var y = 8; y < n - 8; y++) {
      for (var x = 8; x < n - 8; x++) {
        var bit = ((hash >> ((x * 7 + y * 13) % 32)) & 1) === 1;
        if (bit) {
          svg +=
            '<rect x="' +
            x * cell +
            '" y="' +
            y * cell +
            '" width="' +
            cell +
            '" height="' +
            cell +
            '" fill="#0A1229"/>';
        }
      }
    }
    svg += "</svg>";
    el.innerHTML = svg;
  }

  drawQR("qr-code", "https://nortech.example/menu?qr=daily", 150);
  var IM = [
    "assets/img/slides/slide-01.jpg",
    "assets/img/slides/slide-02.jpg",
    "assets/img/slides/slide-03.jpg",
    "assets/img/slides/slide-04.jpg",
    "assets/img/slides/slide-05.jpg",
  ];
  var rm2 = matchMedia("(prefers-reduced-motion:reduce)").matches;
  var SL = [
    [
      "Impression grand format",
      "Bâches, vinyles et kakémonos imprimés avec une netteté éclatante.",
      "gf",
    ],
    [
      "Textile personnalisé",
      "Polos, t-shirts et uniformes à vos couleurs.",
      "tx",
    ],
    [
      "Objets promotionnels",
      "Tasses, gourdes, casquettes et agendas qui portent votre marque.",
      "ob",
    ],
    [
      "Solutions web",
      "Des sites rapides et élégants qui inspirent confiance.",
      "web",
    ],
    [
      "Menus QR",
      "Chevalets de table : vos clients scannent, vous mettez à jour en direct.",
      "qr",
    ],
  ];
  var IM2 = [
    "assets/img/services/service-01.jpg",
    "assets/img/services/service-02.jpg",
    "assets/img/services/service-03.jpg",
    "assets/img/services/service-04.jpg",
    "assets/img/services/service-05.jpg",
    "assets/img/services/service-06.jpg",
    "assets/img/services/service-07.jpg",
  ];
  var ID2 = ["app", "bot", "design", "mkt", "uv", "pa", "dl"];
  ID2.forEach(function (id, j) {
    var b = $("gr").querySelector('[data-a="' + id + '"]');
    if (!b) return;
    var c = b.closest(".svc"),
      p = document.createElement("div");
    p.className = "pic";
    p.dataset.k = j;
    p.style.cssText = "background-image:url(" + IM2[j] + ");cursor:zoom-in";
    c.insertBefore(p, c.firstChild);
  });
  function openLightbox(src, alt) {
    var o = document.createElement("div");
    o.className = "lb";
    var im = document.createElement("img");
    im.src = src;
    im.alt = alt || "";
    o.appendChild(im);
    o.onclick = function () {
      o.remove();
    };
    document.body.appendChild(o);
    return o;
  }
  $("gr").addEventListener("click", function (e) {
    var p = e.target.closest(".pic[data-k]");
    if (!p) return;
    openLightbox(IM2[p.dataset.k], "");
  });
  var wh = document.querySelector(".wh");
  wh.classList.add("im");
  wh.style.backgroundImage = "url(" + IM[0] + ")";
  SL.forEach(function (s, i) {
    var b = $("gr").querySelector('[data-a="' + s[2] + '"]');
    if (!b) return;
    var c = b.closest(".svc"),
      p = document.createElement("div");
    p.className = "pic";
    p.style.backgroundImage = "url(" + IM[i] + ")";
    c.insertBefore(p, c.firstChild);
  });
  var st = $("stg");
  st.innerHTML =
    SL.map(function (s, i) {
      return (
        '<figure class="sl' +
        (i ? "" : " on") +
        '"><img src="' +
        esc(IM[i]) +
        '" alt="' +
        esc(s[0]) +
        '" loading="' +
        (i ? "lazy" : "eager") +
        '" decoding="async"><figcaption><b>' +
        esc(s[0]) +
        "</b><span>" +
        esc(s[1]) +
        '</span><a class="btn p" href="#devis" data-svc="' +
        esc(s[2]) +
        '">Demander un devis →</a></figcaption></figure>'
      );
    }).join("") +
    '<div class="dots">' +
    SL.map(function (s, i) {
      return (
        '<button type="button" aria-label="' +
        esc(s[0]) +
        '" class="' +
        (i ? "" : "on") +
        '"></button>'
      );
    }).join("") +
    '</div><i class="bar"></i>';
  var cu = 0,
    tm,
    sls = st.querySelectorAll(".sl"),
    dts = st.querySelectorAll(".dots button"),
    bar = st.querySelector(".bar");
  function goS(n) {
    cu = (n + SL.length) % SL.length;
    sls.forEach(function (e, i) {
      e.classList.toggle("on", i === cu);
    });
    dts.forEach(function (e, i) {
      e.classList.toggle("on", i === cu);
    });
    bar.style.animation = "none";
    void bar.offsetWidth;
    bar.style.animation = "";
  }
  function autoS() {
    clearInterval(tm);
    if (rm2) {
      bar.style.display = "none";
      return;
    }
    tm = setInterval(function () {
      goS(cu + 1);
    }, 5500);
  }
  dts.forEach(function (b, i) {
    b.onclick = function () {
      goS(i);
      autoS();
    };
  });
  st.addEventListener("pointerenter", function () {
    clearInterval(tm);
    bar.style.animationPlayState = "paused";
  });
  st.addEventListener("pointerleave", function () {
    bar.style.animationPlayState = "";
    autoS();
  });
  autoS();
  if (!rm2)
    addEventListener(
      "scroll",
      function () {
        var b = st.getBoundingClientRect();
        st.style.setProperty(
          "--py",
          (
            ((b.top + b.height / 2 - innerHeight / 2) / innerHeight) *
            -34
          ).toFixed(1) + "px",
        );
      },
      { passive: true },
    );
  st.addEventListener("click", function (e) {
    var im = e.target.closest("img");
    if (!im) return;
    openLightbox(im.src, im.alt);
  });
  addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      var o = document.querySelector(".lb");
      if (o) o.remove();
    }
  });
  /* Reveal, compteurs, progression */
  var io = new IntersectionObserver(
    function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        var t = e.target;
        t.classList.add("on");
        if (t.dataset.c && !isNaN(+t.dataset.c) && t.tagName === "B") {
          var n = +t.dataset.c,
            t0 = performance.now();
          (function f(t1) {
            var p = Math.min((t1 - t0) / 1400, 1);
            t.textContent = Math.round(n * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(f);
          })(t0);
        }
      });
    },
    { threshold: 0.15 },
  );
  document.querySelectorAll(".rv,.stat b[data-c]").forEach(function (e) {
    io.observe(e);
  });
  addEventListener(
    "scroll",
    function () {
      var d = document.documentElement,
        m = d.scrollHeight - d.clientHeight;
      $("pb").style.transform = "scaleX(" + (m > 0 ? d.scrollTop / m : 0) + ")";
    },
    { passive: true },
  );
  var fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  document.querySelectorAll(".svc").forEach(function (c) {
    c.addEventListener("pointermove", function (e) {
      var b = c.getBoundingClientRect();
      c.style.setProperty("--x", e.clientX - b.left + "px");
      c.style.setProperty("--y", e.clientY - b.top + "px");
      if (!fine || rm2) return;
      var px = (e.clientX - b.left) / b.width - 0.5,
        py = (e.clientY - b.top) / b.height - 0.5;
      c.style.setProperty("--ry", (px * 9).toFixed(2) + "deg");
      c.style.setProperty("--rx", (-py * 7).toFixed(2) + "deg");
    });
    c.addEventListener("pointerleave", function () {
      c.style.setProperty("--rx", "0deg");
      c.style.setProperty("--ry", "0deg");
    });
  });
  var rm = matchMedia("(prefers-reduced-motion:reduce)").matches,
    sc = $("sc");
  if (!rm) {
    var it = sc.querySelectorAll("[data-d]"),
      hero = document.querySelector(".hero");
    hero.addEventListener("pointermove", function (e) {
      var b = sc.getBoundingClientRect(),
        x = (e.clientX - b.left) / b.width - 0.5,
        y = (e.clientY - b.top) / b.height - 0.5;
      it.forEach(function (el) {
        var d = +el.dataset.d;
        el.style.translate = x * d + "px " + y * d + "px";
      });
      if (fine) {
        sc.style.setProperty("--sc-ry", (x * 7).toFixed(2) + "deg");
        sc.style.setProperty("--sc-rx", (-y * 5).toFixed(2) + "deg");
      }
    });
    hero.addEventListener("pointerleave", function () {
      it.forEach(function (el) {
        el.style.translate = "0px 0px";
      });
      sc.style.setProperty("--sc-ry", "0deg");
      sc.style.setProperty("--sc-rx", "0deg");
    });
  }
  var W = [
      "sites web",
      "applications",
      "chatbots",
      "menus QR",
      "identités visuelles",
      "campagnes digitales",
      "impressions",
    ],
    wi = 0,
    cj = 0,
    dl = 0,
    rot = $("rot");
  if (rm) rot.textContent = W[0];
  else
    (function tk() {
      var w = W[wi],
        d;
      cj += dl ? -1 : 1;
      rot.textContent = w.slice(0, cj);
      d = dl ? 35 : 80;
      if (!dl && cj === w.length) {
        dl = 1;
        d = 1400;
      } else if (dl && !cj) {
        dl = 0;
        wi = (wi + 1) % W.length;
        d = 300;
      }
      setTimeout(tk, d);
    })();
  var tb = document.querySelectorAll(".tabs button");
  tb.forEach(function (b) {
    b.onclick = function () {
      tb.forEach(function (x) {
        x.setAttribute("aria-pressed", x === b);
      });
      document.querySelectorAll(".svc").forEach(function (c) {
        var ok = b.dataset.f === "all" || c.dataset.c === b.dataset.f;
        c.hidden = !ok;
        if (ok) c.classList.add("on");
      });
    };
  });
  $("th").onclick = function () {
    var r = document.documentElement,
      dk = r.dataset.theme
        ? r.dataset.theme === "dark"
        : matchMedia("(prefers-color-scheme:dark)").matches;
    r.dataset.theme = dk ? "light" : "dark";
  };
  /* Devis */
  function bm(s, d, n) {
    return (
      "Bonjour Nõor Tech, je souhaite un devis.\nService : " +
      s +
      "\nBesoin : " +
      (d || "à préciser") +
      "\nNom : " +
      (n || "—")
    );
  }
  function wa(m) {
    return "https://wa.me/" + N + "?text=" + encodeURIComponent(m);
  }
  $("fw").onclick = function () {
    window.open(
      wa(bm(byId($("fs").value).t, $("fd").value, $("fn").value)),
      "_blank",
      "noopener",
    );
  };
  $("fe").onclick = function () {
    location.href =
      "mailto:nooramirtech@gmail.com?subject=" +
      encodeURIComponent("Demande de devis") +
      "&body=" +
      encodeURIComponent(
        bm(byId($("fs").value).t, $("fd").value, $("fn").value),
      );
  };
  document.querySelectorAll("[data-svc]").forEach(function (a) {
    a.onclick = function () {
      $("fs").value = a.dataset.svc;
    };
  });

  /* Assistant IA sécurisé : LLM serveur + repli local, sans injection HTML. */
  var cp = $("cp"),
    cl = $("cl"),
    cq = $("cq"),
    ci = $("ci"),
    bt = $("cbt"),
    nd = $("nd"),
    on = 0,
    ctx = null,
    fl = null;
  var H = [],
    busy = 0,
    llmEnabled = false,
    sessionId =
      window.crypto && crypto.randomUUID
        ? crypto.randomUUID()
        : String(Date.now()) + Math.random();
  var MAX_MESSAGE = 2000,
    HISTORY_LIMIT = 12,
    CHAT_TIMEOUT = 45000;
  var apiUrl = document.body.getAttribute("data-chat-api") || "/api/chat";

  function addHtml(h) {
    var d = document.createElement("div");
    d.className = "m b";
    d.innerHTML = h;
    cl.appendChild(d);
    cl.scrollTop = cl.scrollHeight;
    return d;
  }
  function addText(t) {
    var d = document.createElement("div");
    d.className = "m u";
    d.textContent = t;
    cl.appendChild(d);
    cl.scrollTop = cl.scrollHeight;
    return d;
  }
  function addReplyText(t) {
    var d = document.createElement("div");
    d.className = "m b";
    d.style.whiteSpace = "pre-wrap";
    d.textContent = t;
    cl.appendChild(d);
    cl.scrollTop = cl.scrollHeight;
    return d;
  }
  function add(h, u) {
    if (u) return addText(h);
    return addHtml(h);
  }
  function chips(a) {
    cq.innerHTML = "";
    a.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = c[0];
      b.disabled = !!busy;
      b.onclick = function () {
        if (busy) return;
        addText(c[0]);
        c[1]();
      };
      cq.appendChild(b);
    });
    cl.scrollTop = cl.scrollHeight;
  }
  function clearChips() {
    cq.innerHTML = "";
  }
  function say(h, c) {
    var t = addHtml('<span class="ty"><i></i><i></i><i></i></span>');
    clearChips();
    setTimeout(function () {
      t.innerHTML = h;
      cl.scrollTop = cl.scrollHeight;
      if (c) chips(c);
    }, 320);
    return t;
  }
  function sayText(t, c) {
    var d = addReplyText(t);
    if (c) chips(c);
    return d;
  }
  function setBusy(v) {
    busy = v ? 1 : 0;
    ci.disabled = !!busy;
    var sendBtn = $("cs");
    if (sendBtn) sendBtn.disabled = !!busy;
    cq.querySelectorAll("button").forEach(function (b) {
      b.disabled = !!busy;
    });
    cp.setAttribute("aria-busy", v ? "true" : "false");
    if (!busy) {
      ci.focus();
      cl.scrollTop = cl.scrollHeight;
    }
  }
  function cp2(m) {
    var ok = function () {
        say(
          "Commande copiée ✅ Ouvrez WhatsApp, choisissez le contact <b>70 503 20 26</b> et collez le message.",
        );
      },
      ko = function () {
        var a = document.createElement("textarea");
        a.value = m;
        a.setAttribute("aria-hidden", "true");
        document.body.appendChild(a);
        a.select();
        try {
          document.execCommand("copy");
        } catch (e) {}
        a.remove();
        ok();
      };
    navigator.clipboard ? navigator.clipboard.writeText(m).then(ok, ko) : ko();
  }
  function go(m) {
    var w = null;
    try {
      w = window.open(wa(m), "_blank", "noopener");
    } catch (e) {}
    if (!w)
      say(
        "WhatsApp ne s’ouvre pas ici. Copiez la commande puis collez-la sur le <b>70 503 20 26</b>.",
        [
          [
            "Copier la commande",
            function () {
              cp2(m);
            },
          ],
        ],
      );
  }
  function main() {
    return [
      [
        "Nos services",
        function () {
          say(
            "Nous couvrons deux univers : <b>solutions numériques</b> (sites, applications, chatbots, menus QR, design, marketing) et <b>impression</b> (grand format, UV, textile, papeterie, objets, lettrage). Lequel vous intéresse ?",
            [
              [
                "Solutions numériques",
                function () {
                  grp("d");
                },
              ],
              [
                "Impression",
                function () {
                  grp("p");
                },
              ],
            ],
          );
        },
      ],
      [
        "Obtenir un devis",
        function () {
          sq(null);
        },
      ],
      ["Comment ça marche ?", proc],
      ["Délais", delay],
      ["Contact", contact],
    ];
  }
  function grp(c) {
    say(
      "Choisissez un service :",
      V.filter(function (v) {
        return v.c === c;
      })
        .map(function (v) {
          return [
            v.t,
            function () {
              show(v);
            },
          ];
        })
        .concat([
          [
            "← Retour",
            function () {
              say("Que souhaitez-vous savoir ?", main());
            },
          ],
        ]),
    );
  }
  function show(v) {
    ctx = v;
    say(
      "<b>" +
        esc(v.t) +
        "</b><br>" +
        esc(v.p) +
        "<small>" +
        esc(v.g.join(" · ")) +
        "</small>",
      [
        [
          "Obtenir un devis",
          function () {
            sq(v);
          },
        ],
        [
          "Prix et délais",
          function () {
            quote(v);
          },
        ],
        [
          "Autres services",
          function () {
            say("Que souhaitez-vous savoir ?", main());
          },
        ],
      ],
    );
  }
  function quote(v) {
    v = v || ctx;
    if (v)
      return say(
        "Pas de tarif fixe : le prix dépend de votre projet. Pour un devis <b>" +
          esc(v.t) +
          "</b>, indiquez-moi " +
          esc(v.n) +
          ". Vous recevez un <b>devis détaillé</b> avant toute production.",
        [
          [
            "Lancer ma demande",
            function () {
              sq(v);
            },
          ],
          ["Voir les délais", delay],
        ],
      );
    say(
      "Le prix dépend du service, des quantités et des finitions : nous établissons un <b>devis détaillé</b> avant toute production. Pour quel service le souhaitez-vous ?",
      [
        [
          "Solutions numériques",
          function () {
            grp("d");
          },
        ],
        [
          "Impression",
          function () {
            grp("p");
          },
        ],
      ],
    );
  }
  function delay() {
    say(
      "Le délai dépend de la complexité et des quantités : il est <b>confirmé dans le devis</b>. Aucune production ne démarre avant votre validation écrite du bon à tirer.",
      [
        [
          "Demander un devis",
          function () {
            sq(ctx);
          },
        ],
      ],
    );
  }
  function proc() {
    say(
      "Notre méthode en 5 étapes :<br>1. <b>Brief</b> (besoin, quantité, délai, budget)<br>2. <b>Devis</b> clair avec matière et finitions<br>3. <b>Maquette</b> validée par écrit (bon à tirer)<br>4. <b>Production</b> dans notre atelier ou chez un partenaire<br>5. <b>Livraison</b> après contrôle qualité",
      [
        [
          "Demander un devis",
          function () {
            sq(ctx);
          },
        ],
      ],
    );
  }
  function contact() {
    say(
      'Téléphone : <a href="tel:+' +
        N +
        '">70 503 20 26</a><br>Email : nooramirtech@gmail.com<br>WhatsApp : réponse directe de l’équipe.',
      [
        [
          "Ouvrir WhatsApp",
          function () {
            go("Bonjour Nõor Tech");
          },
        ],
      ],
    );
  }
  function about() {
    say(
      "<b>Nõor Tech</b> est une agence digitale et d’impression : sites web, applications, chatbots, menus QR, design, marketing et impression sur tous supports. <b>Un seul interlocuteur</b>, du devis à la livraison. Nous travaillons avec hôtels, restaurants, PME, écoles, associations, organisateurs d’événements et cabinets.",
      main(),
    );
  }
  function sq(v) {
    if (!v)
      return say(
        "Pour quel service ?",
        V.map(function (x) {
          return [
            x.t,
            function () {
              sq(x);
            },
          ];
        }),
      );
    fl = { v: v, s: "d" };
    say(
      "Parfait : <b>" +
        esc(v.t) +
        "</b>. Décrivez votre besoin en une phrase : " +
        esc(v.n) +
        ". (Écrivez « annuler » pour quitter.)",
    );
  }
  function flow(t) {
    if (/annul|stop|quitter/.test(nz(t))) {
      fl = null;
      return say("C’est noté. Autre chose ?", main());
    }
    if (fl.s === "d") {
      fl.d = t;
      fl.s = "n";
      return say("Merci. Quel est votre nom ?");
    }
    if (fl.s === "n") {
      fl.n = t;
      fl.s = "p";
      return say(
        "Enchanté " +
          esc(t) +
          ". Quel est votre numéro de téléphone ou WhatsApp pour vous recontacter ?",
      );
    }
    var ref = "NT-" + Date.now().toString(36).toUpperCase().slice(-5),
      m =
        "🆕 NOUVELLE COMMANDE " +
        ref +
        "\nService : " +
        fl.v.t +
        "\nBesoin : " +
        fl.d +
        "\nClient : " +
        fl.n +
        "\nTéléphone : " +
        t +
        "\nSource : assistant du site",
      v = fl.v,
      nm = fl.n;
    fl = null;
    say(
      "Merci " +
        esc(nm) +
        " ! Votre commande <b>" +
        esc(ref) +
        "</b> est prête : <small>" +
        esc(v.t) +
        "</small>Appuyez sur le bouton pour la transmettre directement sur le WhatsApp de l’équipe, qui vous répond avec un devis détaillé.",
      [
        [
          "Envoyer la commande sur WhatsApp",
          function () {
            go(m);
          },
        ],
        [
          "Copier la commande",
          function () {
            cp2(m);
          },
        ],
        [
          "Autres questions",
          function () {
            say("Que souhaitez-vous savoir ?", main());
          },
        ],
      ],
    );
  }

  /* Sonde douce : si le backend LLM est absent, les réponses guidées restent actives. */
  if (location.protocol !== "file:" && window.fetch) {
    fetch(
      apiUrl.replace(/\/$/, "").replace(/\/api\/chat$/, "") + "/api/health",
      { headers: { Accept: "application/json" } },
    )
      .then(function (r) {
        return r.ok ? r.json() : null;
      })
      .then(function (s) {
        llmEnabled = !!(s && s.llmConfigured);
        var badge = document.querySelector(".ch small");
        if (badge)
          badge.textContent = llmEnabled
            ? "Assistant IA · LLM sécurisé"
            : "Assistant IA · réponses guidées";
      })
      .catch(function () {
        llmEnabled = false;
      });
  }

  function recentHistory() {
    return H.slice(-HISTORY_LIMIT).map(function (m) {
      return {
        role: m.role === "assistant" ? "assistant" : "user",
        content: String(m.content || "").slice(0, 4000),
      };
    });
  }
  function ai(t) {
    var d = add('<span class="ty"><i></i><i></i><i></i></span>');
    d.style.whiteSpace = "pre-wrap";
    d.innerHTML = "";
    clearChips();
    setBusy(1);
    var controller = window.AbortController ? new AbortController() : null,
      timer = setTimeout(function () {
        if (controller) controller.abort();
      }, CHAT_TIMEOUT);
    var payload = {
      message: t,
      history: recentHistory(),
      service: ctx && ctx.i ? ctx.i : null,
      sessionId: sessionId,
    };
    var opts = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    };
    if (controller) opts.signal = controller.signal;
    fetch(apiUrl, opts)
      .then(function (res) {
        if (!res.ok) {
          var err = new Error("HTTP " + res.status);
          err.status = res.status;
          throw err;
        }
        return res.json();
      })
      .then(function (r) {
        var raw = String(r.text || r.response || "").trim();
        if (!raw) throw new Error("Réponse vide");
        var m = raw.match(/\[\[DEVIS:([a-zA-Z0-9_-]+)\]\]/),
          a = m && byId(m[1]),
          team = r.team || /\[\[EQUIPE\]\]/.test(raw);
        var tx = raw
          .replace(/\[\[[^\]]*\]\]/g, "")
          .replace(/[\s\S]*$/, "")
          .trim(); /* nettoyage prudent ci-dessous */
        tx = raw.replace(/\[\[[^\]]*\]\]/g, "").trim();
        if (!tx)
          tx =
            "Je n’ai pas trouvé de réponse précise. Notre équipe peut vous répondre directement.";
        d.textContent = tx;
        d.className = "m b";
        d.style.whiteSpace = "pre-wrap";
        H.push(
          { role: "user", content: t },
          { role: "assistant", content: tx },
        );
        ctx = a || ctx;
        var c = [];
        if (a)
          c.push([
            "Lancer mon devis",
            function () {
              sq(a);
            },
          ]);
        if (team)
          c.push([
            "Parler à l’équipe",
            function () {
              go("Bonjour Nõor Tech, j’ai une question : " + t);
            },
          ]);
        c.push([
          "Autres sujets",
          function () {
            say("Que souhaitez-vous savoir ?", main());
          },
        ]);
        chips(c);
      })
      .catch(function (e) {
        if (d && d.parentNode) d.remove();
        rule(t);
      })
      .then(function () {
        clearTimeout(timer);
        setBusy(0);
        cl.scrollTop = cl.scrollHeight;
      });
  }

  function reply(t) {
    if (fl) return flow(t);
    if (busy) return;
    if (llmEnabled) return ai(t);
    rule(t);
  }
  function rule(t) {
    if (fl) return flow(t);
    var x = nz(t),
      m = null,
      b = 0;
    V.forEach(function (v) {
      var c = (x.match(v.k) || []).length;
      if (c > b) {
        b = c;
        m = v;
      }
    });
    if (m) ctx = m;
    if (/prix|tarif|cout|combien|devis|budget/.test(x))
      return /devis/.test(x) && !/prix|tarif|combien|cout/.test(x)
        ? sq(m || ctx)
        : quote(m);
    if (/delai|livraison|temps|rapide|urgent/.test(x)) return delay();
    if (
      /etape|methode|process|comment (ca )?(marche|fonctionne)|valider|bon a tirer|bat\b/.test(
        x,
      )
    )
      return proc();
    if (/contact|tel|numero|appel|mail|joindre|adresse/.test(x))
      return contact();
    if (/langue|arabe|anglais|francais/.test(x) && !m)
      return say(
        "Les menus QR sont disponibles en <b>français, anglais et arabe</b>. Notre équipe vous répond en français.",
        [
          [
            "Voir les menus QR",
            function () {
              show(byId("qr"));
            },
          ],
        ],
      );
    if (
      /qui (etes|est)|presente|nõor|noor|agence|entreprise|a propos/.test(x) &&
      !m
    )
      return about();
    if (/merci|super|parfait|ok\b/.test(x) && !m)
      return say("Avec plaisir ! Besoin d’autre chose ?", main());
    if (/^(bonjour|salut|hello|bonsoir|salam|hey)/.test(x) && !m)
      return say("Bonjour ! Quel service vous intéresse ?", main());
    if (m) return show(m);
    say(
      "Je n’ai pas trouvé de réponse précise. Notre équipe peut vous répondre directement, ou choisissez un sujet :",
      main().concat([
        [
          "Parler à l’équipe",
          function () {
            go("Bonjour Nõor Tech, j’ai une question : " + t);
          },
        ],
      ]),
    );
  }

  function openChat(sk) {
    on = 1;
    document.body.classList.add("co");
    cp.hidden = false;
    bt.setAttribute("aria-expanded", "true");
    nd.classList.remove("on");
    if (!cl.children.length && !sk)
      say(
        "Bonjour 👋 Je suis l’assistant de <b>Nõor Tech</b>. Je connais tous nos services, notre méthode et comment obtenir un devis. Que puis-je faire pour vous ?",
        main(),
      );
    setTimeout(function () {
      ci.focus();
    }, 50);
  }
  function closeChat() {
    on = 0;
    document.body.classList.remove("co");
    cp.hidden = true;
    bt.setAttribute("aria-expanded", "false");
    bt.focus();
  }
  bt.onclick = function () {
    on ? closeChat() : openChat();
    return false;
  };
  $("cx").onclick = closeChat;
  $("hc").onclick = function () {
    openChat();
  };
  addEventListener("keydown", function (e) {
    if (e.key === "Escape" && on) closeChat();
  });
  function send() {
    var v = ci.value.trim();
    if (!v || busy) return;
    if (v.length > MAX_MESSAGE) {
      say(
        "Votre message est trop long. Limitez-vous à <b>" +
          MAX_MESSAGE +
          " caractères</b>.",
      );
      return;
    }
    ci.value = "";
    addText(v);
    reply(v);
  }
  $("cs").onclick = send;
  ci.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      send();
    }
  });
  $("gr").addEventListener("click", function (e) {
    var b = e.target.closest("[data-a]");
    if (!b) return;
    openChat(1);
    var v = byId(b.dataset.a);
    if (!v) return;
    addText(v.t);
    show(v);
  });
  setTimeout(function () {
    if (!on) {
      nd.classList.add("on");
      setTimeout(function () {
        nd.classList.remove("on");
      }, 7000);
    }
  }, 5000);
})();
