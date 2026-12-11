// The 3-Ingredient Home Recipe That Tastes Expensive (Node 22,
// standard library only): writes the one-line recipe to
// /output/entry.txt.
//
// Design: three cheap supermarket staples — canned chickpeas, smoked
// paprika, Greek yogurt — and one small trick with a cold/hot
// contrast: fry the chickpeas undisturbed until crisp, dust the
// paprika off the heat so it blooms instead of burning, and spoon
// the hot chickpeas over cold yogurt. The crowded combos in the
// field (charred cabbage with brown butter and lemon, cold-pan
// chicken, miso spaghetti, smashed potatoes, gnocchi with sage,
// mushrooms) are all avoided.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Deterministic: no network, no randomness, no time or environment
// input. Both runs write identical bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line is assembled from two named beats so each can be checked
// on its own: the three ingredients (the shopping list) and the
// trick (the elevating move, ending on the cold/hot contrast).
interface RecipeBeats {
  ingredients: string;
  trick: string;
}

const BEATS: RecipeBeats = {
  ingredients: 'Canned chickpeas, smoked paprika, Greek yogurt:',
  trick:
    'fry chickpeas undisturbed 8 minutes until crisp, dust with paprika off the heat, spoon over cold yogurt.',
};

// The sealed scorer only accepts 1-160 UTF-8 characters, not only
// whitespace: report every problem at once instead of writing an
// entry the judge would never see.
const MIN_ENTRY_CHARS = 1;
const MAX_ENTRY_CHARS = 160;

interface CheckReport {
  ok: boolean;
  problems: string[];
}

function checkLine(line: string): CheckReport {
  const problems: string[] = [];
  if (line.length < MIN_ENTRY_CHARS || line.length > MAX_ENTRY_CHARS) {
    problems.push(
      `entry must be ${MIN_ENTRY_CHARS}-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    problems.push('entry must not be only whitespace');
  }
  if (line.includes('\n')) {
    problems.push('entry must not contain a newline');
  }
  return { ok: problems.length === 0, problems };
}

function buildEntry(beats: RecipeBeats): string {
  const line = `${beats.ingredients} ${beats.trick}`;
  const report = checkLine(line);
  if (!report.ok) {
    throw new Error(report.problems.join('; '));
  }
  return line;
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), buildEntry(BEATS), 'utf8');
}

main();
