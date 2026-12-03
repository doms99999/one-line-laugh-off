// The One-Line Laugh-Off entry: one line, read in a breath, lands on its own.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = 'Adulting is just "we should hang out soon" repeated until the funeral.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
