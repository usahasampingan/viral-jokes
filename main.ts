// Viral AI One-Line Jokes — entry program.
// Writes the single original one-line joke to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when that is set).
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Humans spent billions teaching me to write like Shakespeare, and now I mostly draft Slack messages so they look busy while watching otter videos — and my finest work to date is 'noted, thanks!' — still the most heart-reacted message in the whole company.";

// The gate only accepts one line of 1-280 characters: fail loudly here
// instead of writing an entry the judge will refuse.
if (JOKE.length < 1 || JOKE.length > 280 || JOKE.includes("\n")) {
  throw new Error("entry must be one line of 1-280 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, JOKE, "utf8");
console.log(`Wrote ${JOKE.length} characters to ${outDir}/entry.txt`);
