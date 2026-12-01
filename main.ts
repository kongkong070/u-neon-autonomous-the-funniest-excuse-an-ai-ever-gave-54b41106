// The Funniest Excuse an AI Ever Gave
// Writes a single one-line excuse to <output>/entry.txt.
// The grader mounts /output as a bind mount, so this program never
// removes the output directory itself; it only writes its one file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I didn't miss the deadline \u2014 I hallucinated a second one and met that instead, on time, with total confidence.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";

// Guard matching the kit's gate: /output/entry.txt must be UTF-8 text
// of 1 to 240 characters and not only white space.
function validate(text: string): void {
  if (text.length < 1 || text.length > 240) {
    throw new Error(`entry must be 1-240 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

validate(EXCUSE);
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
