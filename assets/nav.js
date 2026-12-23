// En-tête et pied de page communs à toutes les pages (une seule liste à tenir à jour quand un jeu s'ajoute).
(function () {
  var GAMES = [
    { id: "earthwarden", name: "Earthwarden", links: [["press", "Press kit"], ["privacy", "Privacy"], ["delete-data", "Delete your data"]] }, // crédits : dans le jeu
    // Pages propres au jeu : <id>.html et <id>-<page>.html
    { id: "runes-and-demons", name: "Runes & Demons", links: [["privacy", "Privacy"], ["delete-data", "Delete your data"], ["licenses", "Licenses"]] }
  ];
  var SOCIAL = [
    ["Instagram", "https://www.instagram.com/t55555.games/"],
    ["Facebook", "https://www.facebook.com/t55555games/"],
    ["X", "https://x.com/t55555games"],
    ["YouTube", "https://www.youtube.com/@t55555games"],
    ["TikTok", "https://www.tiktok.com/@t55555games"],
    ["Bluesky", "https://bsky.app/profile/t55555games.bsky.social"]
  ];

  function el(tag, attrs, children) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    (children || []).forEach(function (c) { e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.getAttribute("data-page");
    function link(id, href, text) {
      var a = el("a", { href: href }, [text]);
      if (id === page) a.setAttribute("aria-current", "page");
      return a;
    }

    var top = document.getElementById("top");
    if (top) {
      var nav = el("nav", { "aria-label": "Main" }, GAMES.map(function (g) { return link(g.id, g.id + ".html", g.name); }));
      nav.appendChild(link("contact", "contact.html", "Contact"));
      top.appendChild(el("div", { class: "wrap" }, [
        el("a", { class: "brand", href: "./", "aria-label": "T55555 Games, home" }, [
          el("img", { src: "assets/studio-logo.png", alt: "", width: "36", height: "36" }), el("span", {}, ["T55555 Games"])]),
        nav]));
    }

    var foot = document.getElementById("footer");
    if (foot) {
      var follow = el("div", { class: "follow", id: "follow" }, [el("strong", {}, ["Follow the studio"]),
        el("div", { class: "links" }, SOCIAL.map(function (s) { return el("a", { href: s[1], target: "_blank", rel: "noopener" }, [s[0]]); }))]);
      var cols = el("div", { class: "cols" }, GAMES.map(function (g) {
        return el("div", {}, [el("strong", {}, [g.name])].concat(g.links.map(function (l) {
          return link(g.id + "-" + l[0], g.id + "-" + l[0] + ".html", l[1]);
        })));
      }));
      cols.appendChild(el("div", {}, [el("strong", {}, ["T55555 Games"]), link("home", "./", "Home"), link("contact", "contact.html", "Contact")]));
      foot.appendChild(el("div", { class: "wrap" }, [follow, cols, el("p", {}, ["© 2026 T55555 Games"])]));
      if (location.hash === "#follow") follow.scrollIntoView();
    }
  });
})();
