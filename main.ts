// solana-lowest-price: one-line SOL lowest-price call for make.fun.
// Writes the entry line to /output/entry.txt (or $OUTPUT_DIR/entry.txt)
// and prints it to stdout.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "$58.20 — third tap of the $58.50 shelf: Dec 7 low $58.94, Dec 8 low $58.68, today $58.54, and a market down 31% in a month does not bounce on the third knock.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, ENTRY + "\n", "utf8");
chmodSync(outFile, 0o644);
// Self-check the bounty gate before reporting success: the judge only
// reads /output/entry.txt when it holds 1-180 non-blank characters.
import { readFileSync } from "node:fs";
const written = readFileSync(outFile, "utf8").trim();
if (written.length < 1 || written.length > 180) {
  process.stderr.write(`gate check failed: entry is ${written.length} chars\n`);
  process.exit(1);
}
process.stdout.write(ENTRY + "\n");
