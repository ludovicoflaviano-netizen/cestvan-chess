import fs from "node:fs";
import vm from "node:vm";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const Chess = require("chess.js").Chess;

const html=fs.readFileSync("www/index.html","utf8");
const app=fs.readFileSync("www/app.js","utf8");
const css=fs.readFileSync("www/style.css","utf8");
const pieces=fs.readFileSync("www/pieces.svg","utf8");
const puzzleSource=fs.readFileSync("www/puzzles.js","utf8");
const packageJson=JSON.parse(fs.readFileSync("package.json","utf8"));

if(!html.includes('connect-src \'none\'')) throw new Error("CSP must block all network connections");
if(/<(?:script|link|img)[^>]+(?:src|href)=["']https?:\/\//i.test(html)) throw new Error("Remote HTML asset found");
if(/\b(?:fetch\s*\(|XMLHttpRequest|WebSocket\s*\()/.test(app)) throw new Error("Network API found in app runtime");
if(!html.includes("node_modules/chess.js/chess.js")) throw new Error("Local chess rules library is not loaded");
if(!html.includes("puzzles.js")||!fs.existsSync("node_modules/chess.js/chess.js")) throw new Error("Offline assets are missing");
if(!pieces.includes('id="wk"')||!pieces.includes('id="bp"')) throw new Error("SVG piece set is incomplete");
if(packageJson.dependencies["chess.js"]!=="0.10.3") throw new Error("Unexpected chess.js dependency");
const sandbox={window:{}};
vm.runInNewContext(puzzleSource,sandbox);
const puzzles=sandbox.window.CHESSVAN_PUZZLES;
if(!Array.isArray(puzzles)||puzzles.length<8) throw new Error("Expected at least eight bundled puzzles");
for(const [i,p] of puzzles.entries()){
  const game=new Chess();
  if(!game.load(p.fen)) throw new Error("Puzzle "+(i+1)+" has invalid FEN");
  const move=game.move(p.best);
  if(!move||!game.game_over()||!game.in_checkmate()) throw new Error("Puzzle "+(i+1)+" answer is not checkmate: "+p.best);
}
const initial=new Chess();
if(initial.moves().length!==20) throw new Error("Chess rules smoke test failed");
console.log("Offline verification passed: local assets, no network APIs, SVG pieces, chess rules and "+puzzles.length+" mate puzzles.");
