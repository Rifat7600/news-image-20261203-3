import { cpSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Copy the pre-rendered timeline image to the output directory.
// Deterministic: same input bytes produce the same output bytes.
// The image itself (entry.png) is the entry's whole deliverable;
// this program only places it where the grader reads it.
const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
cpSync(join(root, "entry.png"), join(outDir, "entry.png"));
