(function (P) {
  function renderShared() {
    var base = document.body.getAttribute("data-base") || "";
    var header = document.getElementById("site-header");
    var rail = document.getElementById("side-rail");
    var mobile = document.getElementById("mobile-bar");
    var footer = document.getElementById("site-footer");

    if (header && P.templates) {
      header.innerHTML = P.templates.header(base);
    }
    if (rail && P.templates) {
      rail.innerHTML = P.templates.sideRail(base);
    }
    if (mobile && P.templates) {
      mobile.innerHTML = P.templates.mobileBar(base);
    }
    if (footer && P.templates) {
      footer.innerHTML = P.templates.footer(base);
    }
  }

  function setYear() {
    var node = document.querySelector("[data-year]");
    if (node) {
      node.textContent = new Date().getFullYear();
    }
  }

  function init() {
    document.documentElement.classList.add("js");
    renderShared();
    if (P.theme) {
      P.theme.init();
    }
    if (P.nav) {
      P.nav.init();
    }
    if (P.animations) {
      P.animations.init();
    }
    if (P.projects) {
      P.projects.init();
    }
    if (P.charts) {
      P.charts.init();
    }
    if (P.cursor) {
      P.cursor.init();
    }
    if (P.carousel) {
      P.carousel.init();
    }
    setYear();
    document.documentElement.dataset.jsReady = "true";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window.Portfolio);
