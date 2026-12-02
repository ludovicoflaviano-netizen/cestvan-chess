# Chessvan

Chessvan is an offline chess app for Windows and Android. It uses the supplied Cestvan JavaScript chess bot as its only computer opponent.

## Included
- Full legal chess rules: castling, en passant, promotion, check, checkmate and draws.
- Play as White or Black against Cestvan.
- Bullet, blitz, rapid and untimed local games.
- Adjustable Cestvan search depth.
- Move list, undo, hint, resign, board flip and clocks.
- Local puzzle rush-style tactics with mate-in-one challenges.
- Offline chess lessons covering pieces, openings, tactics and endgames.
- Game archive and local move review with evaluation graph.
- Custom board colors, highlights and piece appearance styles.
- SVG image pieces (not Unicode chess glyphs), responsive UI and local settings.
- Windows EXE and Android APK builds through GitHub Actions.

## Build
```bash
npm install
npm run build:win
```

Android:
```bash
npm install
npm run build:web
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

GitHub Actions builds both targets after pushes to `main`. Download the EXE and APK from the workflow's Artifacts section.

## Scope
Chessvan is intentionally offline and single-player: it does not include online rated matchmaking, multiplayer servers, clubs, global leaderboards, live coaching, or cloud Stockfish analysis. Game review uses Chessvan's own local evaluation; no Stockfish engine is bundled.
