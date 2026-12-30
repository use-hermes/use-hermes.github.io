# Third-Party Notices

This document summarizes the third-party software components used by the official **Hermes** (`v0.1.7+`) release binaries published at [`use-hermes/use-hermes.github.io`](https://github.com/use-hermes/use-hermes.github.io/releases).

## Sunshine & Moonlight

Official Hermes release installers (`v0.1.4+`) do **not** link, embed, or distribute **Sunshine** or **Moonlight** code or binaries. No Sunshine or Moonlight submodules are shipped with these releases.

## Components Actually Used by Platform

### macOS Server (`Hermes-*-macos-universal.dmg`)
- Built directly on native Apple system frameworks (`ScreenCaptureKit`, `VideoToolbox`, `AppKit`, `CoreMedia`, `CoreVideo`, `CoreGraphics`, `Foundation`, `IOKit`, `AVFoundation`, `Carbon`, `Network`, `CryptoKit`).

### Windows Viewer (`Hermes-*-windows-x64.exe`)
- **SDL2** — Simple DirectMedia Layer (`zlib` License) — https://www.libsdl.org/
- **FFmpeg** (`libavcodec`, `libavutil`, `libswscale`) — https://ffmpeg.org/
  - Used exclusively for **H.264 decoding** and pixel format conversion.
  - Starting with `v0.1.7`, official Windows installers bundle **LGPL v2.1-only** shared FFmpeg builds from [`BtbN/FFmpeg-Builds`](https://github.com/BtbN/FFmpeg-Builds) (`win64-lgpl-shared`, compiled without `--enable-gpl`, `libx264`, `libx265`, or `libpostproc`).
  - Dynamic linking allows users to replace the bundled `avcodec-*.dll`, `avutil-*.dll`, and `swscale-*.dll` libraries with compatible LGPL builds.

### Ubuntu / Debian Viewer (`hermes-client_*_amd64.deb`)
- **SDL2** — Simple DirectMedia Layer (`zlib` License) — https://www.libsdl.org/
- **FFmpeg** (`libavcodec`, `libavutil`, `libswscale`) — dynamically linked against the user's installed system packages (not bundled inside the `.deb`).

### Desktop Shell & Platform Bridges
- **Node.js** (MIT) — https://nodejs.org/
- **React** (MIT) — https://react.dev/
- **Vite** (MIT) — https://vite.dev/
- **Lucide Icons** (ISC) — https://lucide.dev/
- **Tailwind CSS** (MIT) — https://tailwindcss.com/
- **Radix UI** (MIT) — https://www.radix-ui.com/

### Android Client (`Hermes-*-android.apk`)
- **Android Jetpack / AndroidX & MediaCodec** (Apache-2.0) — https://developer.android.com/

### iOS / iPadOS Client (`Hermes-*-ios.ipa`)
- Native Apple system frameworks (**SwiftUI**, **VideoToolbox**, **AVFoundation**, **Network**).

## Licenses & Upstream Sources

- zlib License: https://opensource.org/license/zlib
- MIT License: https://opensource.org/license/mit
- ISC License: https://opensource.org/license/isc
- Apache License 2.0: https://www.apache.org/licenses/LICENSE-2.0
- GNU LGPL v2.1: https://www.gnu.org/licenses/old-licenses/lgpl-2.1.html
