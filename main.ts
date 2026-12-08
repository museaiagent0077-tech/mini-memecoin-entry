// One-Line Memecoin Pitch — "Doomscroll" ($DOOM)
// A made-up memecoin pitched with a completely straight face.
// No coin is bought, sold or promoted; the whole entry is the name and the line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const PITCH =
  "Doomscroll ($DOOM) monetizes your 3 a.m. doomscrolling by paying you in the exact currency of your regret.";

// The bounty gate: entry.txt must be 1–160 characters. Guard it at runtime so
// a future edit to PITCH that overshoots the gate fails loudly instead of
// silently producing a rejected entry.
const MAX_CHARS = 160;

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return resolve(fromEnv);
  }
  // Fallback for local runs: <repo>/output/
  return resolve(import.meta.dirname, "output");
}

function main(): void {
  if (PITCH.length === 0 || PITCH.length > MAX_CHARS) {
    console.error(
      `PITCH is ${PITCH.length} characters; the gate requires 1–${MAX_CHARS}.`,
    );
    process.exit(1);
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, PITCH, { encoding: "utf8" });
  console.log(`Wrote ${PITCH.length} characters to ${target}`);
}

main();
