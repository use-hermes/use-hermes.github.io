# Third-Party Notices

This document summarizes the third-party software components used by the official **Hermes** (`v0.1.4+`) release binaries published at [`use-hermes/use-hermes.github.io`](https://github.com/use-hermes/use-hermes.github.io/releases).

## Sunshine & Moonlight

Official Hermes release installers (`v0.1.4+`) do **not** link, embed, or distribute **Sunshine** or **Moonlight** code or binaries. No Sunshine or Moonlight submodules are shipped with these releases.

## Components Actually Used by Platform

### macOS Server (`Hermes-*-macos-universal.dmg`)
- Built directly on native Apple system frameworks (`ScreenCaptureKit`, `VideoToolbox`, `AppKit`, `CoreMedia`, `CoreVideo`, `CoreGraphics`, `Foundation`, `IOKit`, `AVFoundation`, `Carbon`, `Network`).

### Ubuntu / Debian & Windows Viewers (`hermes-client_*_amd64.deb`, `Hermes-*-windows-x64.exe`)
- **SDL2** — Simple DirectMedia Layer (`zlib` License) — https://www.libsdl.org/
- **FFmpeg** (`libavcodec`, `libavutil`, `libswscale`) — https://ffmpeg.org/
  - Used exclusively for **H.264 decoding** and pixel format conversion.
  - Note: default system/MSYS2 builds (`libavcodec-dev` on Ubuntu 24.04 and `mingw-w64-ucrt-x86_64-ffmpeg` on MSYS2 UCRT64) may be compiled with `--enable-gpl` / `--enable-version3` (GPLv3). Transitioning viewer builds to an LGPL-only FFmpeg configuration (no GPL encoders) is planned.
  - Please consult the corresponding upstream package license files for your platform if redistributing viewer binaries linked against GPL-enabled FFmpeg builds.

### Desktop Shell & Platform Bridges
- **Node.js** (MIT) — https://nodejs.org/
- **React** (MIT) — https://react.dev/
- **Vite** (MIT) — https://vite.dev/
- **Lucide Icons** (ISC) — https://lucide.dev/
- **Tailwind CSS** (MIT) — https://tailwindcss.com/

### Android Client (`Hermes-*-android.apk`)
- **Android Jetpack / AndroidX & MediaCodec** (Apache-2.0) — https://developer.android.com/

### iOS / iPadOS Client (`Hermes-*-ios.ipa`)
- Native Apple system frameworks (**SwiftUI**, **VideoToolbox**, **Network**).

## Licenses & Upstream Sources

- zlib License: https://opensource.org/license/zlib
- MIT License: https://opensource.org/license/mit
- ISC License: https://opensource.org/license/isc
- Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0
- GNU LGPL v2.1: https://www.gnu.org/licenses/old-licenses/lgpl-2.1.html
- GNU GPL v3.0: https://www.gnu.org/licenses/gpl-3.0.html
