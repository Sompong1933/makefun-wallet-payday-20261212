// The wallet's honest line the day after payday, in its own voice.
// Angle: whole salary yesterday, three exact amounts gone by lunch,
// and the wallet left guarding coins — a crime scene with pockets.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "I held his whole salary yesterday; by lunch $650 went to rent, $39.99 to a karaoke mic 'for guests', and I'm left guarding $4.20 and a loyalty card — a crime scene with pockets.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
