// Hermes site: resolve download buttons against the latest GitHub release.
// Static v0.1.0 links in the HTML are the fallback if the API is unreachable.
(function () {
  "use strict";
  var REPO = "netovieira/hermes";
  var MATCHERS = {
    deb: /\.deb$/i,
    dmg: /\.dmg$/i,
    exe: /\.exe$/i,
    apk: /\.apk$/i,
    ipa: /\.ipa$/i,
    gnome: /gnome.*\.zip$/i,
    sha: /^SHA256SUMS\.txt$/i
  };
  function humanSize(bytes) {
    if (!bytes) return "";
    var mb = bytes / (1024 * 1024);
    return mb >= 1 ? mb.toFixed(1) + " MB" : Math.round(bytes / 1024) + " KB";
  }
  fetch("https://api.github.com/repos/" + REPO + "/releases/latest", {
    headers: { Accept: "application/vnd.github+json" }
  })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (rel) {
      if (rel.tag_name) {
        document.querySelectorAll("[data-version]").forEach(function (el) {
          el.textContent = rel.tag_name;
        });
      }
      if (rel.html_url) {
        document.querySelectorAll("[data-release-link]").forEach(function (el) {
          el.href = rel.html_url;
        });
      }
      (rel.assets || []).forEach(function (asset) {
        Object.keys(MATCHERS).forEach(function (key) {
          if (!MATCHERS[key].test(asset.name)) return;
          document.querySelectorAll('[data-asset="' + key + '"]').forEach(function (el) {
            el.href = asset.browser_download_url;
          });
          document.querySelectorAll('[data-file="' + key + '"]').forEach(function (el) {
            var suffix = key === "ipa" ? " · unsigned" : "";
            el.textContent = asset.name + " · " + humanSize(asset.size) + suffix;
          });
        });
      });
    })
    .catch(function () { /* keep static fallback links */ });

  fetch("https://api.github.com/repos/" + REPO, {
    headers: { Accept: "application/vnd.github+json" }
  })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (repo) {
      var el = document.getElementById("stars");
      if (el && typeof repo.stargazers_count === "number") {
        el.textContent = "★ " + repo.stargazers_count;
        el.hidden = false;
      }
    })
    .catch(function () { /* stars stay hidden */ });
})();
