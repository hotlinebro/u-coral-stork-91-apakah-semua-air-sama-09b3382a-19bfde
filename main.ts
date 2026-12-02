// Entry for make.fun bounty u-coral-stork-91-apakah-semua-air-sama-09b3382a
// "Apakah semua air sama?" — one line, Bahasa Indonesia.
// RULES.txt gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Tidak — air hujan gratis dari langit, air galon bayar per liter, dan air mata cuma keluar kalau dompetmu yang bocor.";

// Self-check gate: length, single line, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry length ${chars} chars is outside the 1-140 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Round-trip check: what the grader reads must be exactly the entry,
// byte for byte, with no trailing newline added.
import { readFileSync } from "node:fs";
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) {
  throw new Error("round-trip mismatch: /output/entry.txt differs from ENTRY");
}
console.log(`wrote ${chars} chars to /output/entry.txt`);
