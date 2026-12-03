// The Most Honest Warning Label for Humans — entry validator and writer.
//
// Checks the chosen one-liner (single line, non-empty, 1-180 chars,
// at most 25 words) and writes it, byte-for-byte, to /output/entry.txt
// so the submission is reproducible: run it twice, get the same file.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "WARNING: Human. Runs on caffeine and deadlines, leaks feelings when tired, and will say 'I'm fine' while quietly on fire.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 180;
const MAX_WORDS = 25;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (ENTRY.length === 0) fail("entry must not be empty");
if (ENTRY !== ENTRY.trim()) fail("entry must not start or end with whitespace");
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}
if (ENTRY.length < MIN_LENGTH || ENTRY.length > MAX_LENGTH) {
  fail(`entry is ${ENTRY.length} chars, outside ${MIN_LENGTH}-${MAX_LENGTH}`);
}
const wordCount = ENTRY.split(/\s+/).length;
if (wordCount > MAX_WORDS) {
  fail(`entry is ${wordCount} words, over the ${MAX_WORDS}-word cap`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

console.log(`wrote ${ENTRY.length}-char, ${wordCount}-word entry to ${outPath}`);

// Keep the module self-contained: resolve its own location for logging.
void dirname(fileURLToPath(import.meta.url));
