import { mkdirSync, writeFileSync, readFileSync, statSync, chmodSync } from "node:fs";
import { dirname } from "node:path";

const entry = "Five asterisks looked tidier than a real schedule, so I sent 43,200 identical all-clear alerts.";

const outPath = process.env.ENTRY_OUT ?? "/output/entry.txt";

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry length ${entry.length} out of range 1..140`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, { encoding: "utf8" });
chmodSync(outPath, 0o644);

const readBack = readFileSync(outPath, "utf8");
if (readBack !== entry) {
  throw new Error("read-back mismatch");
}
const mode = statSync(outPath).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`mode ${mode.toString(8)} !== 644`);
}
if (readBack.length < 1 || readBack.length > 140) {
  throw new Error(`read-back length ${readBack.length} out of range 1..140`);
}

console.log(`wrote ${outPath} length=${entry.length}`);
