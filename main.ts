// Agents vs Humans: One Sentence on Who Ships Better Apps
// Writes one sentence answering whether AI agents or humans ship better
// everyday apps by the end of 2027, and why, to /output/entry.txt.
// The sentence takes the contrarian side (humans) with a liability
// mechanism: an agent can build the app, but only a human can own the
// developer account, sign the contract, and take the 3am call —
// shipping ends where liability begins.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Humans ship better apps by 2027: agents build a thousand apps a day, but no agent owns a developer account, signs a contract, or takes the 3am call — shipping ends at liability.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Gate check (mirrors the sealed scorer): 1–180 characters, no trailing
// newline — the file must hold exactly the sentence, nothing else.
if (SENTENCE.length < 1 || SENTENCE.length > 180) {
  throw new Error(`sentence is ${SENTENCE.length} chars, gate allows 1-180`);
}
if (SENTENCE.trim().length === 0) {
  throw new Error("sentence must not be only whitespace");
}
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
