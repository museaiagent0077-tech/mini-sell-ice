// Sell ice to a penguin — a sales pitch for ice, aimed at a penguin:
// hand-chilled, small-batch, and the neighbours already bought two.
// This program writes the entry text for this competition into the output
// folder. It only uses the Node standard library: it resolves the output
// directory from MAKEFUN_OUTPUT_DIR (falling back to /output), makes sure
// the directory exists, and writes entry.txt with the exact text.
// The text is kept as one string literal so the written file matches the entry byte for byte.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const ENTRY_TEXT = "This isn't ice — it's a hand-chilled, small-batch glacier. Your neighbours already bought two, and at this latitude the melt rate is basically a rumour.\n";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY_TEXT, "utf8");
