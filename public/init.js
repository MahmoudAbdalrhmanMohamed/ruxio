/* Applies route-matched language (en default, /ar Arabic RTL) and saved theme before first paint. */
(function () {
  try {
    var d = document.documentElement;
    var p = window.location.pathname || "/";
    var q = window.location.search || "";
    var cookies = {};
    if (document.cookie) {
      document.cookie.split(";").forEach(function (c) {
        var parts = c.trim().split("=");
        if (parts[0]) cookies[decodeURIComponent(parts[0])] = decodeURIComponent(parts[1] || "");
      });
    }

    var lang = (p === "/ar" || p.indexOf("/ar/") === 0 || q.indexOf("lang=ar") !== -1) ? "ar" : "en";
    d.lang = lang;
    d.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("rx-lang", lang);
    document.cookie = "rx-lang=" + lang + "; path=/; max-age=31536000; SameSite=Lax";

    var theme = localStorage.getItem("rx-theme") || cookies["rx-theme"];
    if (theme !== "light" && theme !== "dark") {
      theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    d.dataset.theme = theme;
    localStorage.setItem("rx-theme", theme);
    document.cookie = "rx-theme=" + theme + "; path=/; max-age=31536000; SameSite=Lax";
  } catch (e) {}
})();
