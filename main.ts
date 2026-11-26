import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry: one line, at most 140 characters — the apology a smart
// speaker gives its owner after mishearing them.
const ENTRY_LINE =
  "Sorry \u2014 I heard 'play something chill' as 'play something still,' so I paused the music and froze. I have not moved since.";

// The competition gate: /output/entry.txt must be UTF-8 text of
// 1 to 140 characters, not only white space.
const MAX_CHARS = 140;

// Resolve everything relative to this script file, never process.cwd():
// the grader may run node from any working directory.
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

// Validate the line against the competition cap, then write it to
// $MAKEFUN_OUTPUT_DIR only. Never writes into the script's own
// directory and never removes the output directory (it is a mount
// point in the grader: mkdir + write only).
function writeEntry(line: string): void {
  const trimmed = line.trim();
  if (trimmed.length === 0 || trimmed.length > MAX_CHARS) {
    throw new Error(
      `entry line must be 1-${MAX_CHARS} characters, got ${trimmed.length}`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), trimmed, "utf8");
}

writeEntry(ENTRY_LINE);
