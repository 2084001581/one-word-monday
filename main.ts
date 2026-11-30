// One Word for Monday — entry program.
//
// The entry is a single word, "Dawnday", chosen against the judge's naming
// brief (see README.md for the full candidate comparison). This program does
// nothing clever: it holds the word as one literal, checks it against the
// competition gate itself, and writes it byte-for-byte to entry.txt.
//
// Why "Dawnday": real weekday names are built noun + "day" (Sun-day,
// Mon-day = Moon's day), and "Dawnday" follows exactly that pattern, so it
// reads as a day name rather than a description or a joke. Dawn is the first
// light of the day, which gives it the brisk, fresh-start feel of the first
// day of the working week without sounding gloomy. It is short, easy to say
// out loud, and easy to remember after hearing it once. And it slides into
// ordinary sentences wherever "Monday" would go: "on Dawnday", "Dawnday
// morning", "this Dawnday", "next Dawnday".
//
// Deterministic by construction: no input files, no network, no clock, no
// randomness. Every run writes the same bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. One word, no spaces, 7 characters — inside the gate's 1–20.
const WORD = "Dawnday";

// The gate (competition.yaml / RULES.txt): /output/entry.txt must be UTF-8
// text of 1 to 20 characters, not only white space. A single word also has
// to contain no whitespace at all, per the judge's first criterion.
function checkGate(word: string): void {
  // Count code points, not UTF-16 code units: a word with characters
  // outside the BMP (e.g. emoji) must not be over-counted against the
  // 1–20 gate. For the ASCII entry this is identical to word.length.
  const len = [...word].length;
  if (len < 1 || len > 20) {
    throw new Error(`gate: word must be 1-20 characters, got ${len}`);
  }
  if (word.trim().length === 0) {
    throw new Error("gate: word must not be only white space");
  }
  if (/\s/.test(word)) {
    throw new Error("gate: entry must be a single word with no spaces");
  }
}

function main(): void {
  checkGate(WORD);

  // The grader runs this in a sandbox where /output exists. Locally, the
  // directory can be pointed elsewhere for testing without changing the
  // default the grader sees.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  // No trailing newline: the entry is exactly the word, nothing else.
  writeFileSync(outPath, WORD, "utf8");

  // Read it back and confirm what landed on disk is byte-identical to the
  // word we meant to submit. Fail loudly rather than submit a surprise.
  const written = readFileSync(outPath, "utf8");
  if (written !== WORD) {
    throw new Error(
      `verification: entry.txt holds ${JSON.stringify(written)}, expected ${JSON.stringify(WORD)}`,
    );
  }

  console.log(`wrote ${outPath}: ${JSON.stringify(written)} (${[...WORD].length} chars)`);
}

main();
