import { mkdirSync as mkDirT, writeFileSync as putFileT } from "node:fs";
const typoLineT = "I opened 47 tabs to fix one typo in the product name. Legal billed 6 hours and trademarked the typo; fixing it now would infringe.";
const outDirT = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkDirT(outDirT, { recursive: true });
putFileT(outDirT + "/entry.txt", typoLineT);
