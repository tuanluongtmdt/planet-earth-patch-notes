// Planet Earth v2.0 Patch Notes
// make.fun bounty: u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c
// Node 22, stdlib only, no network.
// Writes exactly one patch-note line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Fixed: rain now respects your umbrella. Known issue: it only respects it when you left it at home.";

// Gate check (mirrors the sealed scorer): UTF-8 text, 1-180 chars,
// not only whitespace, a single line.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 180) {
  throw new Error(`entry length ${chars.length} chars, must be 1-180`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
