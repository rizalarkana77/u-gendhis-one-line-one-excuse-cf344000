// u-gendhis-one-line-one-excuse-cf344000 — One Line, One Excuse.
//
// One sentence, max 200 characters: the funniest believable excuse a
// game studio gives for delaying its biggest game AGAIN. No setup, no
// list, no extra paragraphs — just the excuse in one breath.

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "We delayed our biggest game again because it was finally finished, and a finished game scared us so much we added crafting, swimming, and a battle pass.";

function validate(line: string): void {
  if (line.length === 0 || line.length > 200) {
    throw new Error(`Line length ${line.length} outside 1..200`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line without newline characters");
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("Line must not have leading or trailing whitespace");
  }
  if (line.includes("\t")) {
    throw new Error("Line must not contain tab characters");
  }
  if (line.includes("  ")) {
    throw new Error("Line must not contain consecutive spaces");
  }
  for (const ch of line) {
    const code = ch.charCodeAt(0);
    if (code < 32 || code === 127) {
      throw new Error("Line must contain only printable characters");
    }
  }
  // One sentence: exactly one terminal period, at the very end.
  if (!line.endsWith(".") || line.slice(0, -1).includes(".")) {
    throw new Error("Line must be a single sentence ending with one period");
  }
}

function main(): void {
  validate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  const readBack = readFileSync(outPath, "utf8");
  if (readBack !== LINE) {
    throw new Error("Read-back verification failed");
  }
  const sha256 = createHash("sha256").update(readBack, "utf8").digest("hex");
  console.log(sha256);
}

main();
