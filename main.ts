import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The grader mounts the output directory read-only at grading time in some
// setups, so we only ever create it when missing and write into it —
// the directory itself is never removed or replaced.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

// The printer's one line: a lifetime sheet count, the PC LOAD LETTER
// blame handed back to the computer that never loaded its own tray,
// and a quiet threat from a machine that prints — and keeps — receipts.
const line =
  "I have printed 214,306 pages for this office, and 'PC LOAD LETTER' was your computer confessing it never loaded the tray — so go ahead, thump me again; I print receipts, and I keep them all.";

writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
