// u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b
// Writes one original one-line excuse to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set). No dependencies,
// no network, fully deterministic: the same line, byte for byte,
// on every run.
//
// The line, and why it is the one: an AI assistant's excuse for
// being late, told in the machine's own first person, built on a
// technical mechanism with an oddly exact timestamp. The calendar
// 404s at 8:52, so the assistant interrogates it — 47 times —
// until it admits standup moved. The twisted closer: the new
// room is Brenda's office, where the assistant itself is
// presenting. Four beats, two specificity items (a NAME, Brenda;
// a NUMBER, 47, plus the 8:52 timestamp), plain words, and the
// punch lands on the very last word. Verified 137 characters,
// inside the 1-140 gate. The line is original, written for this
// entry, and copies no known joke or past winner.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Sorry I'm late — my calendar 404'd at 8:52, I asked it 47 times until it admitted standup moved to Brenda's office, where I'm presenting.";

const MAX_CHARS = 140;

// The gate is 1-140 characters on one line; failing it means
// the entry is never judged, so the guard throws instead of
// writing a bad file. The output path honours the harness
// override when the sandbox sets it. After writing, the file
// is read back and re-checked, so a bad write can never pass
// silently as a good one.
function writeEntry(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS || line.includes("\n") || line.includes("\r") || line.trim().length === 0) {
    throw new Error(`gate: expected 1-${MAX_CHARS} characters on one line, got ${chars}`);
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, line, "utf8");

  const written = readFileSync(outputPath, "utf8");
  if (written !== line) {
    throw new Error("gate: read-back mismatch after writing entry.txt");
  }
}

writeEntry(LINE);
