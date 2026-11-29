(function (P) {
  const icons = {
    home: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"/></svg>',
    user: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"/></svg>',
    code: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"/></svg>',
    folder: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.25 12.75V6.75A2.25 2.25 0 014.5 4.5h3.75c.6 0 1.17.24 1.59.66l1.06 1.06c.42.42.99.66 1.59.66h6.51a2.25 2.25 0 012.25 2.25v3.62M2.25 12.75v5.25A2.25 2.25 0 004.5 20.25h15a2.25 2.25 0 002.25-2.25v-5.25M2.25 12.75h19.5"/></svg>',
    chart: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"/></svg>',
    briefcase: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.25 14.25v4.5a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25v-4.5m16.5 0V9a2.25 2.25 0 00-2.25-2.25H6A2.25 2.25 0 003.75 9v5.25m16.5 0h-16.5M9 6.75V5.25A2.25 2.25 0 0111.25 3h1.5A2.25 2.25 0 0115 5.25v1.5"/></svg>',
    academic: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.499 5.24 50.57 50.57 0 00-2.658.813m-15.482 0A50.699 50.699 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5"/></svg>',
    trophy: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0"/></svg>',
    envelope: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"/></svg>',
    sun: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"/></svg>',
    moon: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"/></svg>',
    github: '<svg class="icon icon--brand" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 012.9-.39c.98 0 1.97.13 2.9.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.67.8.56A11.51 11.51 0 0023.5 12C23.5 5.73 18.27.5 12 .5z"/></svg>'
  };

  const navItems = [
    { id: "home", label: "Home", icon: "home" },
    { id: "about", label: "About", icon: "user" },
    { id: "skills", label: "Skills", icon: "code" },
    { id: "projects", label: "Projects", icon: "folder" },
    { id: "data-ai", label: "Data/AI", icon: "chart" },
    { id: "experience", label: "Experience", icon: "briefcase" },
    { id: "education", label: "Education", icon: "academic" },
    { id: "achievements", label: "Achievements", icon: "trophy" },
    { id: "contact", label: "Contact", icon: "envelope" }
  ];

  const mobileIds = ["home", "about", "projects", "contact"];

  function getIcon(name) {
    return icons[name] || "";
  }

  function config() {
    return P.config || {};
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function siteName() {
    return escapeHtml(config().name || "Mohammed Raheeq");
  }

  function githubLink() {
    var url = config().github;
    if (!url) {
      return "";
    }
    return '<a class="icon-btn" href="' + escapeHtml(url) + '" target="_blank" rel="noreferrer" aria-label="GitHub profile">' + getIcon("github") + "</a>";
  }

  function sideLink(base, item) {
    return '<a class="side-rail__link" href="' + base + 'index.html#' + item.id + '" data-section-link="' + item.id + '" title="' + item.label + '">' + getIcon(item.icon) + "<span>" + item.label + "</span></a>";
  }

  function mobileLink(base, item) {
    return '<a class="mobile-bar__link" href="' + base + 'index.html#' + item.id + '" data-section-link="' + item.id + '">' + getIcon(item.icon) + "<span>" + item.label + "</span></a>";
  }

  P.templates = {
    header: function (base) {
      return '<div class="site-header__inner">' +
        '<a class="site-brand" href="' + base + 'index.html#home" data-section-link="home">' + siteName() + '</a>' +
        '<div class="site-header__actions">' +
        githubLink() +
        '<button class="theme-toggle" type="button" data-theme-toggle aria-label="Toggle colour theme">' +
        '<span class="theme-toggle__sun">' + getIcon("sun") + "</span>" +
        '<span class="theme-toggle__moon">' + getIcon("moon") + "</span>" +
        "</button>" +
        "</div>" +
        "</div>";
    },
    sideRail: function (base) {
      return navItems.map(function (item) {
        return sideLink(base, item);
      }).join("");
    },
    mobileBar: function (base) {
      return navItems.filter(function (item) {
        return mobileIds.indexOf(item.id) !== -1;
      }).map(function (item) {
        return mobileLink(base, item);
      }).join("");
    },
    footer: function () {
      var url = config().github;
      var link = url ? ' &middot; <a href="' + escapeHtml(url) + '" target="_blank" rel="noreferrer">GitHub</a>' : "";
      return '<div class="site-footer__inner"><p>© <span data-year></span> ' + siteName() + link + "</p></div>";
    }
  };
})(window.Portfolio);
