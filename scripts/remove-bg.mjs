import { removeBackground } from "@imgly/background-removal-node";
import { readFile, writeFile, access } from "node:fs/promises";

const INPUT = "public/logo.png";
const BACKUP = "public/logo-original.png";
const OUTPUT = "public/logo.png";
const forceBackup = process.argv.includes("--force-backup") || process.argv.includes("-f");

const buf = await readFile(INPUT);

let backupExists = false;
try {
  await access(BACKUP);
  backupExists = true;
} catch {
  backupExists = false;
}

if (backupExists && !forceBackup) {
  console.log("Backup already exists, skipping:", BACKUP);
} else {
  await writeFile(BACKUP, buf);
  console.log("Backup saved:", BACKUP);
}

const blob = await removeBackground(new Blob([buf], { type: "image/png" }), {
  output: { format: "image/png", quality: 1 },
});
const ab = await blob.arrayBuffer();
await writeFile(OUTPUT, Buffer.from(ab));
console.log("Wrote transparent PNG:", OUTPUT, `(${(ab.byteLength / 1024).toFixed(1)} KB)`);
