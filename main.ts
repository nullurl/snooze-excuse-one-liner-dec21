// A sleepy negotiation, in one sentence.
//
// The speaker is not really asking for more sleep. They are asking for
// five more minutes with the only version of themselves who seems to
// have everything figured out, before that person vanishes at wake-up.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const plea: string =
  "Five more minutes, please — in my dream I finally had my life " +
  "together, and I need that version of me to explain how before " +
  "she disappears.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function checkLine(line: string): void {
  const length = [...line].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  checkLine(plea);
  const target: string = process.env.ENTRY_TXT ?? "/output/entry.txt";
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, plea + "\n", "utf8");
}

main();
