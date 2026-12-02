import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, the funniest excuse for being late to work.
// Kept deadpan and specific: a runaway parade float, stuck behind the tuba section.
const ENTRY =
  "Sorry I'm late — the traffic jam was caused by a runaway parade float, and I was stuck behind the tuba section.";

function main(): void {
  const outputDir = "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), `${ENTRY}\n`, "utf8");
}

main();
