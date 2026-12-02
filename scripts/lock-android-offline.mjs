import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const manifest = path.resolve("android/app/src/main/AndroidManifest.xml");
let xml = await readFile(manifest, "utf8");
const before = xml;
xml = xml.replace(/\s*<uses-permission\b(?=[^>]*android:name="android.permission\.(?:INTERNET|ACCESS_NETWORK_STATE)")([^>]*)\/?\s*>/g, "");
if (xml !== before) await writeFile(manifest, xml, "utf8");
if (/android\.permission\.(?:INTERNET|ACCESS_NETWORK_STATE)/.test(xml)) {
  throw new Error("Network permission remains in AndroidManifest.xml");
}
console.log("Chessvan Android build: network permissions removed.");
