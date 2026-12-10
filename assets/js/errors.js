"use strict";

/* Erreurs JS lisibles sans exposer de données sensibles. Couleurs d’origine inchangées. */
(function () {
  document.documentElement.classList.add("js");

  function showError(message, line) {
    var box = document.getElementById("eb");
    if (!box) {
      box = document.createElement("div");
      box.id = "eb";
      box.style.cssText =
        "position:fixed;left:8px;right:8px;top:84px;z-index:99;background:#b3261e;color:#fff;font:13px/1.4 monospace;padding:10px 12px;border-radius:10px;word-break:break-word";
      box.setAttribute("role", "alert");
      box.tabIndex = 0;
      box.onclick = function () {
        if (box.parentNode) box.parentNode.removeChild(box);
      };
      box.onkeydown = function (event) {
        if (event.key === "Enter" || event.key === "Escape") box.remove();
      };
      if (document.body) document.body.appendChild(box);
    }
    box.textContent =
      "Erreur JS : " +
      message +
      (line ? " (ligne " + line + ")" : "") +
      " - touchez pour fermer";
  }

  window.onerror = function (message, source, line) {
    showError(message || "Erreur inconnue", line || 0);
  };
  window.addEventListener("unhandledrejection", function () {
    showError("Une opération asynchrone a échoué", 0);
  });
})();
