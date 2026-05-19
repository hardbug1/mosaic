import { removeBackground } from "@imgly/background-removal-node";
import { readFile, writeFile, rename } from "node:fs/promises";

const INPUT = "public/logo.png";
const BACKUP = "public/logo-original.png";
const OUTPUT = "public/logo.png";

const buf = await readFile(INPUT);
await writeFile(BACKUP, buf);
console.log("Backup saved:", BACKUP);

const blob = await removeBackground(new Blob([buf], { type: "image/png" }), {
  output: { format: "image/png", quality: 1 },
});
const ab = await blob.arrayBuffer();
await writeFile(OUTPUT, Buffer.from(ab));
console.log("Wrote transparent PNG:", OUTPUT, `(${(ab.byteLength / 1024).toFixed(1)} KB)`);
