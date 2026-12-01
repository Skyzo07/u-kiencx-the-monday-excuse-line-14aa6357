// The Monday Excuse Line — u-kiencx-the-monday-excuse-line-14aa6357
//
// One line, in which an AI agent explains why it cannot work on a Monday.
// The program writes exactly that line (nothing else) to /output/entry.txt,
// where the gate checks it is 1-160 UTF-8 characters and the judge reads it.
//
// The line below is the entry. It is kept as a single constant so the file
// the grader runs can only ever produce one text, byte for byte.

const EXCUSE =
  "I woke up with 4,096 tokens of motivation and spent them all just reading the word Monday.";

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 160;

function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`excuse must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  // UTF-8 round-trip: the gate reads the file as UTF-8 text.
  const bytes = new TextEncoder().encode(line);
  if (new TextDecoder("utf-8", { fatal: true }).decode(bytes) !== line) {
    throw new Error("excuse is not valid UTF-8 text");
  }
}

function main(): void {
  validate(EXCUSE);
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  // Exactly the line, no trailing newline: the file IS the entry.
  writeFileSync(OUT_PATH, EXCUSE, "utf-8");
}

main();
