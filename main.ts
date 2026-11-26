// The Comment Above the Code — u-mfnakmal-the-comment-above-the-code-35e38026
// One line, as if left by a developer above fragile production code.
// Node 22, stdlib only, deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "// DO NOT touch processRefund() — it only works because the timezone bug cancels out the rounding bug. Fix either one and 4,217 customers get charged twice. Ask Priya. She left in 2021.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters.
const MAX_CHARS = 200;
if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${ENTRY.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
