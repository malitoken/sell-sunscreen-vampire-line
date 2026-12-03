// Sell Sunscreen to a Vampire: one line, written to /output/entry.txt
// (UTF-8, 1 to 140 characters, no trailing newline; the gate allows 199).
//
// The line sells sunscreen to a vampire by naming what the vampire actually
// wants: to be present at a daytime family moment. No coffin, mirror or
// garlic joke — the pitch is attendance at a daughter's wedding, and the
// punch is RSVPing from a coffin.

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "One bottle of SPF 100 and you can finally attend your daughter's daytime wedding instead of RSVPing from a coffin.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`entry is ${LINE.length} characters: the gate takes 1 to 140, not only white space`);
}
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE);
chmodSync(join(out, 'entry.txt'), 0o644); // the grader collects outputs as another user
console.log(`wrote ${LINE.length} characters to ${join(out, 'entry.txt')}`);
