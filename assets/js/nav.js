(function (P) {
  function getLinks() {
    return document.querySelectorAll("[data-section-link]");
  }

  function setActive(id) {
    var links = getLinks();
    for (var i = 0; i < links.length; i += 1) {
      links[i].classList.toggle("is-active", links[i].getAttribute("data-section-link") === id);
    }
  }

  function getSections() {
    var links = getLinks();
    var sections = [];
    for (var i = 0; i < links.length; i += 1) {
      var id = links[i].getAttribute("data-section-link");
      var section = document.getElementById(id);
      if (section && sections.indexOf(section) === -1) {
        sections.push(section);
      }
    }
    return sections;
  }

  function getHeaderOffset() {
    var header = document.querySelector(".site-header");
    return (header ? header.offsetHeight : 0) + 24;
  }

  function updateActive() {
    var sections = getSections();
    if (!sections.length) {
      return;
    }

    var offset = getHeaderOffset();
    var current = sections[0].id;

    for (var i = 0; i < sections.length; i += 1) {
      if (sections[i].getBoundingClientRect().top <= offset) {
        current = sections[i].id;
      }
    }

    var doc = document.documentElement;
    if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2) {
      current = sections[sections.length - 1].id;
    }

    setActive(current);
  }

  function init() {
    var links = getLinks();
    if (!links.length) {
      return;
    }

    var page = document.body.getAttribute("data-page");

    if (page === "project") {
      setActive("projects");
      return;
    }

    if (page !== "home") {
      return;
    }

    var behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

    for (var i = 0; i < links.length; i += 1) {
      links[i].addEventListener("click", function (event) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
          return;
        }

        var id = this.getAttribute("data-section-link");
        var target = document.getElementById(id);
        if (!target) {
          return;
        }

        event.preventDefault();
        target.scrollIntoView({ behavior: behavior, block: "start" });

        try {
          history.replaceState(null, "", "#" + id);
        } catch (error) {
          return;
        }
      });
    }

    var ticking = false;

    function onScroll() {
      if (ticking) {
        return;
      }
      ticking = true;
      window.requestAnimationFrame(function () {
        updateActive();
        ticking = false;
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("load", updateActive);
    updateActive();
  }

  P.nav = {
    init: init
  };
})(window.Portfolio);
