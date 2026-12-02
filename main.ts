// Sell Sunscreen to a Vampire — make.fun one-liner entry.
// The program writes exactly one line (124 characters) to entry.txt.
// A vampire who has missed 412 sunrises buys SPF 50 to watch the 413th
// from his own front step: one patch of sun, one bottle, one sunrise back.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Vlad counted 412 sunrises he had missed, then bought the SPF 50 with the orange cap and watched 413 from his own front step.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
