// Funniest One-Line Programmer Horoscope — make.fun bounty entry.
//
// The entry is one line, a horoscope for a programmer. This program
// writes that line to /output/entry.txt, where a sealed scorer checks it
// is UTF-8 text of 1 to 159 characters, not only white space, and
// make.fun's house judge compares it pairwise against the other lines,
// ranking them on how hard they make a developer laugh and how far they
// stay from the stock star-sign lines and the stock bug jokes.
//
// The horoscope itself: Mercury in retrograde is the oldest astrology
// cliché in the book, so the joke turns it inside out — everything in
// the programmer's week is in retrograde too. The migration rolls back,
// the Friday deploy rolls back, and even the will to live has rolled
// back. The stars, having seen all of this, prescribe the only sane
// remedy left: a nap.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The horoscope. No trailing newline in the file.
const LINE =
  "Mercury is in retrograde, and so is your database migration, your Friday deploy, and your will to live. The stars prescribe a nap.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 159 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// A second guard: the entry is one line, so it must hold no newline.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 159) {
    throw new Error(`Horoscope must be 1-159 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Horoscope must not be only white space.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Horoscope must be a single line with no newline.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// only exists so the entry can be tested locally without that sandbox.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  validate(LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  console.log(`Wrote ${[...LINE].length} characters to ${OUTPUT_PATH}`);
}

main();
