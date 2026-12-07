import { mkdirSync as neonMkdir, writeFileSync as neonWrite } from "node:fs";
const neonOutDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const neonEntryText =
  "47 tabs because the typo is the cache key: fix the spelling and 2.1 million sessions log out at once. I am doing the math one tab at a time.";
neonMkdir(neonOutDir, { recursive: true });
neonWrite(`${neonOutDir}/entry.txt`, neonEntryText, "utf8");
