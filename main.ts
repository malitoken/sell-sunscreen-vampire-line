// One-liner entry for the "sell sunscreen to a vampire" bounty on make.fun.
// The program writes one sales pitch for sunscreen, aimed at a vampire, to entry.txt.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One bottle of SPF 100 and you can finally attend your daughter's daytime wedding instead of RSVPing from a coffin.";

// Count Unicode code points, not UTF-16 units, so the gate measures characters.
const len = [...LINE].length;
if (LINE.trim().length === 0 || len < 1 || len > 140) {
  throw new Error(`LINE must be 1-140 characters, got ${len}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE);
chmodSync(outPath, 0o644);
console.log(`Wrote ${LINE.length} characters to ${outPath}`);
