(function (P) {
  function init() {
    var root = document.querySelector("[data-carousel]");
    if (!root) {
      return;
    }

    var track = root.querySelector("[data-carousel-track]");
    if (!track) {
      return;
    }

    var slides = track.children;
    var count = slides.length;
    var index = 0;
    var prev = root.querySelector("[data-carousel-prev]");
    var next = root.querySelector("[data-carousel-next]");
    var dots = root.querySelector("[data-carousel-dots]");
    var buttons = [];

    if (count <= 1) {
      if (prev) {
        prev.hidden = true;
      }
      if (next) {
        next.hidden = true;
      }
      if (dots) {
        dots.hidden = true;
      }
      return;
    }

    function go(target) {
      index = (target + count) % count;
      track.style.transform = "translateX(-" + (index * 100) + "%)";

      for (var i = 0; i < count; i += 1) {
        slides[i].setAttribute("aria-hidden", i === index ? "false" : "true");

        if (buttons[i]) {
          buttons[i].classList.toggle("is-active", i === index);
          buttons[i].setAttribute("aria-current", i === index ? "true" : "false");
        }
      }
    }

    if (dots) {
      for (var i = 0; i < count; i += 1) {
        (function (slideIndex) {
          var button = document.createElement("button");
          button.type = "button";
          button.className = "carousel__dot";
          button.setAttribute("aria-label", "Go to achievement " + (slideIndex + 1));
          button.addEventListener("click", function () {
            go(slideIndex);
          });
          dots.appendChild(button);
          buttons.push(button);
        })(i);
      }
    }

    if (prev) {
      prev.addEventListener("click", function () {
        go(index - 1);
      });
    }

    if (next) {
      next.addEventListener("click", function () {
        go(index + 1);
      });
    }

    root.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(index - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        go(index + 1);
      }
    });

    go(0);
  }

  P.carousel = {
    init: init
  };
})(window.Portfolio);
