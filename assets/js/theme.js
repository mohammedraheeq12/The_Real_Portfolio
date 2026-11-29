(function (P) {
  var KEY = "portfolio-theme";

  function read() {
    try {
      return localStorage.getItem(KEY);
    } catch (error) {
      return null;
    }
  }

  function write(value) {
    try {
      localStorage.setItem(KEY, value);
    } catch (error) {
      return;
    }
  }

  function apply(theme) {
    document.documentElement.dataset.theme = theme;
    var button = document.querySelector("[data-theme-toggle]");
    if (button) {
      button.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    }
    document.dispatchEvent(new CustomEvent("themechange", { detail: { theme: theme } }));
  }

  function init() {
    apply(read() === "dark" ? "dark" : "light");
    document.addEventListener("click", function (event) {
      var button = event.target.closest("[data-theme-toggle]");
      if (!button) {
        return;
      }
      var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      apply(next);
      write(next);
    });
  }

  P.theme = {
    init: init,
    apply: apply
  };
})(window.Portfolio);
