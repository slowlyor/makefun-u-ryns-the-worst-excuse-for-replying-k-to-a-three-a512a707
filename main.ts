// The worst excuse for replying "k" to a three-paragraph message.
// Writes exactly one line (1-280 chars) to /output/entry.txt.
// Deterministic: no randomness, no network, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const EXCUSE =
  "I read it twice, cried once, then my thumb panicked and hit 'k' " +
  "because my brain treats your feelings like a pop quiz I didn't study for.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, EXCUSE + "\n", "utf8");

console.log(`Wrote ${EXCUSE.length} chars to ${outPath}`);
