import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const manifest = path.resolve("android/app/src/main/AndroidManifest.xml");
let xml = await readFile(manifest, "utf8");
xml = xml.replace(/\s*<uses-permission\b(?=[^>]*android:name="android.permission\.(?:INTERNET|ACCESS_NETWORK_STATE)")([^>]*)\/?\s*>/g, "");
if (!xml.includes("xmlns:tools=")) {
  xml = xml.replace("<manifest ", '<manifest xmlns:tools="http://schemas.android.com/tools" ');
}
const markers = [
  '<uses-permission android:name="android.permission.INTERNET" tools:node="remove" />',
  '<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" tools:node="remove" />'
].join("\n    ");
xml = xml.replace("<application", markers + "\n    <application");
await writeFile(manifest, xml, "utf8");
console.log("Chessvan Android: INTERNET and ACCESS_NETWORK_STATE are removed during manifest merge.");
