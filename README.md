# Hermes — use-hermes.github.io

Landing page for [Hermes](https://github.com/netovieira/hermes) by THEROVERSE:
run your Mac apps anywhere, like they're native. Individual macOS windows
streamed to Ubuntu, Windows, Android and iOS over your local network.
Open source, GPLv3.

- Live site: https://use-hermes.github.io
- Real Hermes icon and crimson/cosmos identity from `netovieira/hermes`
  (`apps/desktop/public/hermes-icon.png`, `DESIGN.md`).
- Three languages: pt-BR, English and Spanish (auto-detected, switchable).
- The visitor's OS (macOS, Ubuntu/Linux, Windows, Android, iOS) is detected
  and the main download button points at that platform's build.
- Downloads always resolve to the latest release of
  [netovieira/hermes](https://github.com/netovieira/hermes/releases/latest)
  via the GitHub API; without the API they fall back to `/releases/latest`,
  never to a pinned old version.
- Plain static HTML/CSS/JS — no build step. GitHub Pages serves the repo root.
