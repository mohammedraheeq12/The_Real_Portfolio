(function (P) {
  function init() {
    var cards = document.querySelectorAll("[data-project-card]");

    for (var i = 0; i < cards.length; i += 1) {
      (function (card) {
        var button = card.querySelector("[data-project-toggle]");
        if (!button) {
          return;
        }

        var details = document.getElementById(button.getAttribute("aria-controls"));
        if (!details) {
          return;
        }

        button.addEventListener("click", function () {
          var isOpen = button.getAttribute("aria-expanded") === "true";

          button.setAttribute("aria-expanded", isOpen ? "false" : "true");
          details.hidden = isOpen;
          card.classList.toggle("is-open", !isOpen);
          button.textContent = isOpen ? "View details" : "Close details";
        });
      })(cards[i]);
    }
  }

  P.projects = {
    init: init
  };
})(window.Portfolio);
