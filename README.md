# Chessvan

Chessvan is an offline-first, single-player chess app for Windows and Android. Its only computer opponent is the bundled Cestvan JavaScript engine.

## Included
- Legal chess rules: castling, en passant, promotion, check, checkmate and draws.
- Play either color against Cestvan with bullet, blitz, rapid or untimed clocks.
- Adjustable engine strength, legal-move hints, undo, resign and board flip.
- Autosaved current game, local game archive, PGN export and local review graph.
- Eight bundled mate-in-one puzzles, including a date-selected daily challenge.
- Offline lessons for piece movement, opening principles, checkmate, tactics and endgames.
- Custom square/highlight colors, four piece appearances, coordinates, sound and reduced motion.
- SVG image pieces; no Unicode chess glyphs are used for board pieces.

## Offline guarantees
- All game code, chess rules, piece artwork, lessons and puzzles are bundled with the app.
- Electron blocks HTTP, HTTPS, WebSocket and FTP requests and denies external navigation.
- Android build removes INTERNET and ACCESS_NETWORK_STATE permissions.
- The app does not use remote accounts, servers, analytics, cloud sync or online assets.
- Settings, unfinished games and the game archive stay in local app storage.

The build machine needs internet access to download build dependencies. Once installed, Chessvan does not need internet to play.

## Build

Windows:
```bash
npm install
npm test
npm run build:win
```

Android:
```bash
npm install
npm test
npm run build:web
npx cap add android
npx cap sync android
node scripts/lock-android-offline.mjs
cd android
./gradlew assembleDebug
```

GitHub Actions runs offline verification before building the Windows EXE and Android APK. Download both from the successful workflow run's Artifacts section.

## Deliberate limitations
Chessvan is local and single-player. It does not provide online rated matchmaking, multiplayer servers, clubs, global leaderboards, coaching streams, cloud analysis or a bundled Stockfish engine. The analysis page uses Chessvan's own lightweight local evaluation; it does not claim Stockfish-grade accuracy.
