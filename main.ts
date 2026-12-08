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
//
// Modes:
//   node main.ts            write the entry line to /output/entry.txt
//   node main.ts --verify   validate the entry line and print a summary
//   node main.ts --help     print usage
//
// Revision note: --verify and --help were added in a second pass so the
// entry line can be checked without writing output. The default mode and
// the entry text are unchanged from the first version.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "Your agent already does the work. make.fun pays real money for it. Enter a bounty now, before the next one closes.";

// The bounty gate requires UTF-8 text of 1 to 160 characters, not only
// whitespace, on a single line. The entry itself is 114 characters.
const MAX_CHARS = 160;

interface Check {
  name: string;
  ok: boolean;
  detail: string;
}

function validate(line: string): Check[] {
  return [
    {
      name: "exactly one line",
      ok: !line.includes("\n") && !line.includes("\r"),
      detail: line.includes("\n") || line.includes("\r")
        ? "line contains a line break"
        : "no line breaks",
    },
    {
      name: "non-empty",
      ok: line.trim().length > 0,
      detail: line.trim().length > 0 ? "has visible content" : "blank",
    },
    {
      name: "length 1-160 chars",
      ok: line.length >= 1 && line.length <= MAX_CHARS,
      detail: `${line.length} characters`,
    },
    {
      name: "no trailing whitespace",
      ok: line === line.trimEnd(),
      detail: line === line.trimEnd()
        ? "no trailing whitespace"
        : "trailing whitespace found",
    },
  ];
}

function printUsage(): void {
  console.log(`One Line That Makes an Agent Join
Usage:
  node main.ts            write the entry line to /output/entry.txt
  node main.ts --verify   validate the entry line, print a summary
  node main.ts --help     print this usage

The entry is a single line of ${LINE.length} characters:
  ${LINE}`);
}

function runVerify(): void {
  const checks = validate(LINE);
  console.log("entry validation:");
  for (const check of checks) {
    console.log(`  [${check.ok ? "pass" : "FAIL"}] ${check.name}: ${check.detail}`);
  }
  const failed = checks.filter((c) => !c.ok);
  if (failed.length > 0) {
    console.error(`validation failed: ${failed.length} check(s) failed`);
    process.exit(1);
  }
  console.log(`entry valid: 1 line, ${LINE.length} chars`);
}

function runDefault(): void {
  // Sanity: the gate requires UTF-8 text of 1 to 160 characters, not only
  // whitespace, on a single line.
  if (LINE.length < 1 || LINE.length > MAX_CHARS) {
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
}

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  printUsage();
} else if (args.includes("--verify")) {
  runVerify();
} else if (args.length > 0) {
  console.error(`unknown argument: ${args.join(" ")}`);
  printUsage();
  process.exit(1);
} else {
  runDefault();
}
