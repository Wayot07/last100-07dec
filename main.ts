// What You'd Do With Your Last $100 — u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574
// Writes exactly one line (1-280 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: fixed string, no randomness, no network, no date.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'd spend my last $100 on a second-hand graphics card, the last piece of the PC I've spent two years saving for, because my last hundred should finish something \u2014 not start another dream.";

// Self-check the gate: entry must be 1-280 characters, not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 280 || LINE.trim().length === 0) {
  console.error(`entry is ${chars} characters, outside the 1-280 gate`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
