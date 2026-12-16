/* ScoutPro – apparition des blocs au défilement
   Même effet que sur scoutpro.fr : chaque élément monte de 34 px
   en devenant visible (0,8 s), avec un léger décalage entre les éléments
   d'une même section. Sans JavaScript, tout reste affiché normalement. */
(function () {
  var reduit = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduit || !("IntersectionObserver" in window)) return;

  document.documentElement.classList.add("anim");

  var cibles = ".etiquette, h1, h2, h3.espace-haut, .sous-titre, .intro, .boutons, .chiffres, " +
               ".carte, figure, .tableau-scroll, .faq details, .encadre, .sommaire, .note-offres, .liste";

  document.querySelectorAll(".bandeau, .section").forEach(function (bloc) {
    var rang = 0;
    bloc.querySelectorAll(cibles).forEach(function (el) {
      if (el.closest(".carte") && !el.classList.contains("carte")) return; /* le contenu d'une carte suit sa carte */
      if (el.closest(".faq details") && !el.matches("details")) return;
      el.classList.add("apparition", "delai-" + Math.min(rang, 5));
      rang++;
    });
  });

  var observateur = new IntersectionObserver(function (entrees) {
    entrees.forEach(function (entree) {
      if (entree.isIntersecting) {
        entree.target.classList.add("visible");
        observateur.unobserve(entree.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  document.querySelectorAll(".apparition").forEach(function (el) { observateur.observe(el); });
})();
