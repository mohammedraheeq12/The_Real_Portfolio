(function (P) {
  function init() {
    var cursor = document.querySelector("[data-cursor]");
    if (!cursor) {
      return;
    }

    if (window.matchMedia("(hover: none)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cursor.style.display = "none";
      return;
    }

    var targetX = 0;
    var targetY = 0;
    var currentX = 0;
    var currentY = 0;

    document.addEventListener("pointermove", function (event) {
      targetX = event.clientX;
      targetY = event.clientY;
      cursor.classList.add("is-active");
    });

    document.documentElement.addEventListener("pointerleave", function () {
      cursor.classList.remove("is-active");
    });

    document.addEventListener("pointerover", function (event) {
      var target = event.target;
      if (!target || !target.closest) {
        return;
      }
      var interactive = target.closest("a, button, [data-cursor-link]");
      var text = target.closest("p, h1, h2, h3, h4, span, li");
      cursor.classList.toggle("is-link", Boolean(interactive));
      cursor.classList.toggle("is-text", !interactive && Boolean(text));
    });

    function frame() {
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;
      cursor.style.transform = "translate(" + currentX + "px, " + currentY + "px) translate(-50%, -50%)";
      window.requestAnimationFrame(frame);
    }

    frame();
  }

  P.cursor = {
    init: init
  };
})(window.Portfolio);
