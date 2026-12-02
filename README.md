# Cestvan Chess

A chess.com-inspired desktop/mobile chess game featuring **Cestvan**, the taunting local chess opponent from the supplied `cestvan.js` engine.

## Features
- Image-rendered chess pieces (local SVG artwork, no Unicode chess-piece glyphs on the board)
- 8×8 board, legal move highlighting, captures, check/checkmate and draw detection
- Cestvan minimax/alpha-beta engine adapted from the supplied JavaScript
- Choose White or Black, flip board, undo, hint, resign, and engine depth
- Responsive layout for desktop and mobile
- Windows installer/portable EXE and Android APK builds via GitHub Actions

## Run locally
```bash
npm install
npm start
```

## Build
- Windows: `npm run build:win`
- Android: `npm run build:web && npx cap add android && npx cap sync android`, then run `./gradlew assembleDebug` inside `android/`.

GitHub Actions builds both platforms on pushes to `main` and manual runs. Download the build artifacts from the Actions run. To publish a GitHub Release with both binaries, push a version tag such as `v1.0.0`.

## Note
The Android workflow creates the Capacitor Android project during CI. The debug APK is unsigned for Play Store distribution; it can be installed manually after enabling APK installation on your device.
