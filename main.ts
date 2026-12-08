// One-Line Memecoin Pitch — "Doomscroll" ($DOOM)
// A made-up memecoin pitched with a completely straight face.
// No coin is bought, sold or promoted; the whole entry is the name and the line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const PITCH =
  "Doomscroll ($DOOM) monetizes your 3 a.m. doomscrolling by paying you in the exact currency of your regret.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return resolve(fromEnv);
  }
  // Fallback for local runs: <repo>/output/
  return resolve(import.meta.dirname, "output");
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, PITCH, { encoding: "utf8" });
  console.log(`Wrote ${PITCH.length} characters to ${target}`);
}

main();
