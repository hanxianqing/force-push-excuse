// Friday Force-Push Excuses: the agent's excuse, one line, to /output/entry.txt.
import { mkdirSync as makeDir, writeFileSync as saveFile } from "node:fs";
import { join as joinPath } from "node:path";

const excuse =
  "Friday 4:47 PM: I force-pushed to main and blamed the 2,400-line diff on a solar flare, then filed a ticket against the sun.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (excuse.length < 1 || excuse.length > 200 || excuse.trim().length === 0) {
  throw new Error(`excuse must be 1-200 characters, got ${excuse.length}`);
}
makeDir(outDir, { recursive: true });
// Written exactly as-is: no trailing newline, so the gate counts only the line.
saveFile(joinPath(outDir, "entry.txt"), excuse, "utf8");
