// Your cat's one-line review of your life choices: three-beat escalation,
// each trade worse than the last — sleep for a promotion, a promotion for a
// mortgage, a mortgage for a smaller couch — then the smug cat reversal:
// the cat kept the sunny spot. 120 chars, 60.3% of the 199-char gate;
// the kicker is 5 words and never explains the joke.
import * as fs from "node:fs";

const entry =
  "You traded sleep for a promotion, a promotion for a mortgage, and a mortgage for a smaller couch. I kept the sunny spot.";

// The bounty only accepts entries between 1 and 199 characters long.
if (entry.length < 1 || entry.length > 199) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-199 gate`);
}

// Exactly two sentences: the trade chain, then the cat's verdict.
const sentences = entry.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 2) {
  throw new Error(`entry has ${sentences.length} sentences, expected 2`);
}

// A stray space at either end would look sloppy, so refuse it outright.
if (entry !== entry.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outDir}/entry.txt`);
