// The 2 AM Three-Ingredient Snack Recipe Contest (program/v1).
//
// Concepts scored (taste / practicality / clarity / charm, /20):
// egg-and-cheese toast 17 (common), chip-and-jalapeno-cheese
// nachos 18 (jalapenos less universal), apple-cheddar grilled
// cheese 18 (needs bread and cheese both fresh), stuffed dates
// with peanut butter and chocolate 17 (dates less plausible),
// banana-egg-oat pancakes 16 (breakfast, not a craving),
// banana-cocoa-peanut-butter mug brownie 17 (cocoa less sure).
// Winner, 19: a peanut-butter banana tortilla crisp. Tortilla,
// peanut butter and a banana are true late-night staples; a dry
// pan means no fourth ingredient sneaks in as oil or butter;
// four minutes, one pan, and the contrast is the craving --
// shattering tortilla, molten peanut butter, jammy banana,
// sweet and salty and creamy and crunchy at once. The Elvis
// name makes it memorable without adding bacon or honey.
//
// Node standard library only, deterministic, no network:
// validate the gate, then write the recipe to
// $MAKEFUN_OUTPUT_DIR or /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "The 2 A.M. Elvis (Hold the Regret)",
  "Exactly 3 ingredients: 1 large flour tortilla, 2 tablespoons peanut butter, 1 ripe banana.",
  "1. Spread the peanut butter edge to edge over half the tortilla. Cover it with banana coins sliced about 5 mm thick.",
  "2. Fold shut. Toast in a dry pan over medium heat for 2 minutes per side, pressing gently, until deep golden and crisp.",
  "3. Rest 1 minute, cut into wedges, and eat warm: shattering tortilla, molten peanut butter, jammy banana — sweet, salty, creamy, crunchy.",
  "",
].join("\n");

const count = [...entry].length;
if (!entry.trim()) throw new Error("blank entry");
if (count > 600) throw new Error(`${count} characters, over the 600 limit`);
for (const part of [
  "Exactly 3 ingredients:",
  "1 large flour tortilla",
  "2 tablespoons peanut butter",
  "1 ripe banana",
  "dry pan",
  "2 minutes per side",
]) {
  if (!entry.includes(part)) throw new Error(`missing part ${part}`);
}

// Revision: pin the exact length so any future edit that pads
// the recipe toward the 600 cap (or drops a step) fails loudly
// here instead of silently changing the entered recipe.
if (count !== 501) throw new Error(`expected 501 characters, got ${count}`);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), entry, "utf8");
console.log(`wrote ${count} characters to ${join(destination, "entry.txt")}`);
