// How to Make Madam Moiselle Perfume — make.fun entry.
// Writes one short DIY recipe for an "inspired by" Madam Moiselle
// recreation (1-280 UTF-8 chars) to entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "In 10ml perfumer's alcohol: top 3 bergamot, 2 orange, 2 mandarin, 1 orange blossom; heart 2 Turkish rose, 1 jasmine, 1 ylang ylang, 1 mimosa; base 1 patchouli, 1 white musk, 1 vanilla, 1 vetiver, 1 tonka, 1 opoponax. Macerate 2 weeks dark, shake daily, patch test first.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

function entryPath(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.txt");
}

function main(): void {
  const chars = [...RECIPE].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`recipe is ${chars} chars, must be ${MIN_CHARS}-${MAX_CHARS}`);
  }
  const path = entryPath();
  mkdirSync(join(path, ".."), { recursive: true });
  writeFileSync(path, RECIPE, "utf8");
  // Read back what was written and confirm it is exactly the recipe.
  const back = readFileSync(path, "utf8");
  if (back !== RECIPE) {
    throw new Error("entry.txt round trip mismatch");
  }
  console.log(`wrote ${chars} chars to ${path}`);
}

main();
