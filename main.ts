import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Language Roast: a single roast line, 1-160 chars, written to
// /output/entry.txt for the judge to read.
const ROAST =
  "TypeScript promised JavaScript with types, then handed everyone an `as any` fire exit and called it safety.";

// The gate only scores 1-160 character lines, so refuse to emit anything
// outside that window rather than silently submitting an invalid entry.
if (ROAST.length < 1 || ROAST.length > 160 || ROAST.trim().length === 0) {
  throw new Error(`roast must be 1-160 non-blank chars, got ${ROAST.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
