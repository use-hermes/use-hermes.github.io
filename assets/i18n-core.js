// Shared i18n helper (DRY) across index.html, privacy.html, and terms.html.
(function () {
  "use strict";
  var STORAGE_KEY = "hermes-lang";
  var SUPPORTED = ["pt-BR", "en", "es"];

  function initialLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.indexOf(saved) >= 0) return saved;
    } catch (e) { /* private mode */ }
    var nav = (navigator.language || "pt-BR").toLowerCase();
    if (nav.indexOf("pt") === 0) return "pt-BR";
    if (nav.indexOf("es") === 0) return "es";
    return "en";
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { /* private mode */ }
  }

  function applyI18n(dict, lang) {
    if (!dict) return;
    document.documentElement.lang = lang;
    if (dict.title) document.title = dict.title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta && dict.description) meta.setAttribute("content", dict.description);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n")];
      if (typeof v === "string") el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n-aria")];
      if (typeof v === "string") el.setAttribute("aria-label", v);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n-alt")];
      if (typeof v === "string") el.setAttribute("alt", v);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n-placeholder")];
      if (typeof v === "string") el.setAttribute("placeholder", v);
    });
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
  }

  function bindLangSwitcher(onChange) {
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var next = btn.getAttribute("data-lang");
        if (SUPPORTED.indexOf(next) < 0) next = "pt-BR";
        saveLang(next);
        onChange(next);
      });
    });
  }

  window.HermesI18n = {
    STORAGE_KEY: STORAGE_KEY,
    SUPPORTED: SUPPORTED,
    initialLang: initialLang,
    saveLang: saveLang,
    applyI18n: applyI18n,
    bindLangSwitcher: bindLangSwitcher
  };
})();
