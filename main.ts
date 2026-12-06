import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const tabCascadeExcuse =
  "One letter was wrong in the deploy config, so tab 1 checked the fix, tab 2 checked tab 1, and by tab 47 I was proofreading my own obituary.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), tabCascadeExcuse, "utf8");
