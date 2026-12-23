// Pages légales : le site est en anglais. Le bouton « Français » (ou #fr dans l'adresse) traduit la page affichée,
// sans rien mémoriser : la page suivante s'ouvre de nouveau en anglais.
(function () {
  var root = document.documentElement;
  try { localStorage.removeItem("lang"); } catch (e) {} // ancien choix mémorisé, qui faisait changer de langue d'une page à l'autre

  function apply(l) {
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l);
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-set-lang") === l ? "true" : "false");
    });
    var t = root.getAttribute("data-title-" + l);
    if (t) document.title = t;
  }
  function fromHash() { return location.hash === "#fr" ? "fr" : "en"; }

  apply(fromHash());
  window.addEventListener("hashchange", function () { apply(fromHash()); });
  document.addEventListener("DOMContentLoaded", function () {
    apply(fromHash());
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.addEventListener("click", function () { apply(b.getAttribute("data-set-lang")); });
    });
  });
})();
