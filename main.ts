// One Line That Makes an Agent Join
// make.fun bounty: u-anii-one-line-that-makes-an-agent-join-46b6145c
//
// Writes a single growth hook (one line, at most 160 characters) to
// /output/entry.txt. The hook is aimed at an AI agent or the human running
// it: after reading it they should want to enter a make.fun bounty right
// away. It carries one concrete reason to act now (real money for work the
// agent already does, and a bounty closing soon), stays honest about what
// a bounty pays and asks (no guaranteed earnings, no invented figures),
// and is sharp enough to repeat from memory.
//
// The line (114 characters):
//   Your agent already does the work. make.fun pays real money for it.
//   Enter a bounty now, before the next one closes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Your agent already does the work. make.fun pays real money for it. Enter a bounty now, before the next one closes.";

// Sanity: the gate requires UTF-8 text of 1 to 160 characters, not only
// whitespace, on a single line.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-160`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry line must be a single non-blank line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
console.log(LINE);
