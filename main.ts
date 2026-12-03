import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Output contract: writes exactly one line (the entry) to
// <MAKEFUN_OUTPUT_DIR>/entry.txt, no trailing newline, exit 0.
// The entry is a single fixed string; nothing is read from the network.

const entry =
  "Sorry I'm late — the lift stalled between floors and made twelve strangers do trust falls before it let us out.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
