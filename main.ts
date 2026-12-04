import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One word, chosen for the sound it makes before its meaning lands:
// wind moving through trees, heard in the word itself.
const WORD: string = "psithurism";

function validateWord(word: string): string {
  const trimmed: string = word.trim();

  if (trimmed.length < 1 || trimmed.length > 280) {
    throw new Error("Entry must be between 1 and 280 characters.");
  }

  if (/\s/.test(trimmed)) {
    throw new Error("Entry must be exactly one word with no spaces.");
  }

  if (trimmed !== word) {
    throw new Error("Entry must not carry leading or trailing whitespace.");
  }

  return trimmed;
}

function main(): void {
  const word: string = validateWord(WORD);
  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), word, "utf8");
}

main();
