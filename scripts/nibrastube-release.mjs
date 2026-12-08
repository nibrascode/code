// Release helper for the NibrasTube download page.
//   node scripts/nibrastube-release.mjs /path/to/release-folder
// The folder holds NibrasTube-<version>-<abi>.apk and update.json (from the app build).
// It copies the APKs and update.json into public/NibrasTube/ and rewrites
// src/data/nibrastube-release.json (the ONE place the page, the /NibrasTube/apk redirect read).
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const root = path.resolve(import.meta.dirname, "..");
const from = path.resolve(process.argv[2] ?? "");
if (!process.argv[2] || !fs.existsSync(path.join(from, "update.json"))) {
  console.error("usage: node scripts/nibrastube-release.mjs <release-folder with update.json + APKs>");
  process.exit(1);
}
const update = JSON.parse(fs.readFileSync(path.join(from, "update.json"), "utf8"));
const version = update.versionName;
const pub = path.join(root, "public/NibrasTube");
const files = {};
for (const abi of ["arm64-v8a", "armeabi-v7a"]) {
  const name = `NibrasTube-${version}-${abi}.apk`;
  const src = path.join(from, name);
  const buf = fs.readFileSync(src);
  const sha256 = crypto.createHash("sha256").update(buf).digest("hex");
  if (update.sha256?.[abi] && update.sha256[abi] !== sha256) throw new Error(`${name}: sha256 differs from update.json`);
  const url = update.apkUrl?.[abi];
  if (url !== `https://nibrascode.com/NibrasTube/${name}`) throw new Error(`${name}: update.json apkUrl is ${url}`);
  files[abi] = { name, bytes: buf.length, sha256 };
  fs.copyFileSync(src, path.join(pub, name));
}
for (const f of fs.readdirSync(pub)) {
  if (/^NibrasTube-.*\.apk$/.test(f) && !Object.values(files).some((x) => x.name === f)) fs.rmSync(path.join(pub, f));
}
fs.copyFileSync(path.join(from, "update.json"), path.join(pub, "update.json"));
const release = {
  version,
  versionCode: update.versionCode,
  date: new Date().toISOString().slice(0, 10),
  minAndroid: "7.0",
  files,
  latest: "arm64-v8a",
};
fs.writeFileSync(path.join(root, "src/data/nibrastube-release.json"), JSON.stringify(release, null, 2) + "\n");
// Keep the download file name in the APK header in step with the version.
const vj = path.join(root, "vercel.json");
const vtxt = fs.readFileSync(vj, "utf8").replace(/filename=\\"NibrasTube-[^"\\]*\.apk\\"/, `filename=\\"NibrasTube-${version}.apk\\"`);
fs.writeFileSync(vj, vtxt);
console.log("NibrasTube release", version, files);
