(function (P) {
  function prefersReduced() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function escapeHtml(value) {
    return value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function revealAll() {
    var items = document.querySelectorAll(".reveal");
    for (var i = 0; i < items.length; i += 1) {
      items[i].classList.add("is-visible");
    }
  }

  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) {
      return;
    }

    if (prefersReduced() || !("IntersectionObserver" in window)) {
      revealAll();
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    for (var i = 0; i < items.length; i += 1) {
      observer.observe(items[i]);
    }
  }

  function splitName() {
    var name = document.querySelector("[data-split-name]");
    if (!name || name.getAttribute("data-split-ready") === "true") {
      return name;
    }

    var text = name.textContent.replace(/\s+/g, " ").trim();
    if (!text) {
      return name;
    }

    var words = text.split(" ");
    var markup = "";

    for (var i = 0; i < words.length; i += 1) {
      markup += '<span class="hero__word" aria-hidden="true">';
      for (var j = 0; j < words[i].length; j += 1) {
        markup += '<span class="hero__letter">' + escapeHtml(words[i].charAt(j)) + "</span>";
      }
      markup += "</span>";
    }

    name.setAttribute("aria-label", text);
    name.innerHTML = markup;
    name.setAttribute("data-split-ready", "true");
    return name;
  }

  function initHero() {
    var hero = document.querySelector(".section--hero");
    if (!hero) {
      return;
    }

    var name = splitName();
    var avatar = hero.querySelector("[data-hero-avatar]");

    if (prefersReduced() || !window.anime) {
      if (avatar) {
        avatar.classList.add("is-visible");
      }
      return;
    }

    hero.classList.add("hero--animate");

    var timeline = window.anime.timeline({ easing: "easeOutExpo" });

    if (name) {
      timeline.add({
        targets: name.querySelectorAll(".hero__letter"),
        opacity: [0, 1],
        translateY: [26, 0],
        rotate: [6, 0],
        duration: 900,
        delay: window.anime.stagger(32)
      });
    }

    timeline.add({
      targets: hero.querySelectorAll(".eyebrow, .hero__badge, .hero__lead, .hero__roles, .hero__actions, .hero__meta"),
      opacity: [0, 1],
      translateY: [18, 0],
      duration: 700,
      delay: window.anime.stagger(60)
    }, name ? "-=600" : 0);

    if (avatar) {
      timeline.add({
        targets: avatar,
        opacity: [0, 1],
        scale: [0.8, 1],
        duration: 800,
        easing: "easeOutBack"
      }, "-=500");
    }

    window.setTimeout(function () {
      hero.classList.remove("hero--animate");
      if (avatar) {
        avatar.classList.add("is-visible");
      }
    }, 4200);
  }

  function initTypewriter() {
    var node = document.querySelector("[data-typewriter]");
    if (!node) {
      return;
    }

    var roles = P.config && P.config.roles && P.config.roles.length
      ? P.config.roles
      : ["Vibecoder", "Graphic Designer", "Gamer"];

    if (prefersReduced()) {
      node.textContent = roles[0];
      return;
    }

    var roleIndex = 0;
    var charIndex = roles[0].length;
    var deleting = false;

    node.textContent = roles[0];

    function schedule() {
      var current = roles[roleIndex];
      var delay = deleting ? 45 : 90;

      if (!deleting && charIndex === current.length) {
        deleting = true;
        delay = 1700;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 300;
      }

      window.setTimeout(function () {
        var role = roles[roleIndex];
        charIndex += deleting ? -1 : 1;
        node.textContent = role.slice(0, Math.max(0, charIndex));
        schedule();
      }, delay);
    }

    schedule();
  }

  function initMagnetic() {
    if (prefersReduced() || (window.matchMedia && window.matchMedia("(hover: none)").matches)) {
      return;
    }

    var items = document.querySelectorAll("[data-magnetic]");

    for (var i = 0; i < items.length; i += 1) {
      (function (item) {
        item.addEventListener("pointermove", function (event) {
          var rect = item.getBoundingClientRect();
          var x = event.clientX - rect.left - rect.width / 2;
          var y = event.clientY - rect.top - rect.height / 2;
          item.style.transform = "translate(" + (x * 0.18) + "px, " + (y * 0.22) + "px)";
        });

        item.addEventListener("pointerleave", function () {
          item.style.transform = "";
        });
      })(items[i]);
    }
  }

  function initParallax() {
    if (prefersReduced() || (window.matchMedia && window.matchMedia("(max-width: 767px)").matches)) {
      return;
    }

    var nodes = document.querySelectorAll("[data-parallax]");
    if (!nodes.length) {
      return;
    }

    var ticking = false;

    function update() {
      var scroll = window.pageYOffset || document.documentElement.scrollTop;

      for (var i = 0; i < nodes.length; i += 1) {
        var rate = parseFloat(nodes[i].getAttribute("data-parallax")) || 0;
        nodes[i].style.transform = "translate3d(0, " + (scroll * rate) + "px, 0)";
      }

      ticking = false;
    }

    window.addEventListener("scroll", function () {
      if (ticking) {
        return;
      }
      ticking = true;
      window.requestAnimationFrame(update);
    }, { passive: true });

    update();
  }

  function init() {
    initReveal();
    initHero();
    initTypewriter();
    initMagnetic();
    initParallax();
  }

  P.animations = {
    init: init
  };
})(window.Portfolio);
