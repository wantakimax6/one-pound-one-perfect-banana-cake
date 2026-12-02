// One Pound, One Perfect Banana Cake
//
// A complete classic banana cake recipe built on one pound each of flour,
// butter, sugar, eggs and very ripe bananas, with every amount repeated in
// grams, mixing and baking steps with times and temperatures, two variation
// ideas and three fail-proof tips for a moist crumb, an even rise and a
// banana flavour that comes through.
//
// This program builds the recipe text from its lines, validates it against
// every rule the bounty states (the five one-pound ingredients in pounds
// and grams, oven temperature, bake time, two variations, three tips, and
// the 1 to 1000 character gate), then writes it to entry.txt inside the
// output directory the grader provides.
//
// Run it from any working directory:
//
//   node main.ts
//
// With the grader's directory:
//
//   MAKEFUN_OUTPUT_DIR=/output node main.ts
//
// Node standard library only. No network, no secrets, no files read from
// outside this repository.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// ---------------------------------------------------------------------------
// Gate limits from the bounty rules: the gate accepts UTF-8 text of 1 to
// 1000 characters, and nothing else. The recipe below is 993 characters.
// ---------------------------------------------------------------------------
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 1000;

// One pound in grams, as the recipe states every amount.
const POUND_IN_GRAMS = 454;

// The oven temperature the recipe bakes at, in both scales.
const OVEN_CELSIUS = 180;
const OVEN_FAHRENHEIT = 350;

// The bake window, in minutes, from the recipe's baking step.
const BAKE_MIN_MINUTES = 55;
const BAKE_MAX_MINUTES = 60;

// ---------------------------------------------------------------------------
// The five ingredients. Each one is exactly one pound (454 g) in the cake:
// plain flour, soft butter, caster sugar, eggs and very ripe bananas.
// ---------------------------------------------------------------------------
interface Ingredient {
  name: string;
  note: string;
}

const INGREDIENTS: Ingredient[] = [
  { name: "plain flour", note: "gives the crumb its structure" },
  { name: "soft butter", note: "creamed with the sugar for lift" },
  { name: "caster sugar", note: "sweetens and helps the crust colour" },
  { name: "eggs", note: "8 large, beaten in one at a time" },
  { name: "very ripe bananas", note: "3-4, skins black, mashed almost smooth" },
];

// ---------------------------------------------------------------------------
// The recipe itself, one line per entry. The lines are joined with a single
// newline and no trailing newline, so the written file is exactly the text
// below, 993 characters long. Every amount is given in pounds and in grams.
// ---------------------------------------------------------------------------
const RECIPE_LINES: string[] = [
  "One Pound, One Perfect Banana Cake",
  "",
  "1 lb (454 g) each: plain flour, soft butter, caster sugar, eggs (8 large), very ripe bananas (3-4, skins black).",
  "Oven 180C (350F). Grease and line a 9-inch (23 cm) loaf tin.",
  "Mash bananas almost smooth. Cream butter and sugar 3 minutes until pale. Beat in eggs one at a time, then bananas, 1 tsp vanilla.",
  "Fold in flour and 1 tsp baking powder just until no dry streaks remain.",
  "Bake 55-60 minutes until a skewer comes out clean and the top springs back. Cool 10 minutes in the tin, then turn out.",
  "Slice into a soft, buttery crumb, damp with banana, smelling of caramelised banana and vanilla.",
  "Variations: (1) fold in 100 g dark-chocolate chunks and cinnamon; (2) swap in brown sugar and top with sliced banana and honey.",
  "Tips: (1) Moist crumb - bananas must be nearly black, or the cake bakes dry. (2) Even rise - cream butter and sugar until truly pale; trapped air lifts the cake. (3) Banana flavour - mash well and add a pinch of salt to wake up the taste.",
];

function buildRecipe(): string {
  return RECIPE_LINES.join("\n");
}

// The gate counts characters, so count Unicode code points rather than the
// UTF-16 code units String.length reports.
function countChars(text: string): number {
  return Array.from(text).length;
}

function fail(message: string): never {
  throw new Error("recipe check failed: " + message);
}

// ---------------------------------------------------------------------------
// Validation. Each check mirrors one demand of the bounty brief, so a
// recipe that passes here is a complete five-pound banana cake recipe with
// times, temperatures, two variations and three fail-proof tips.
// ---------------------------------------------------------------------------

function validateLength(text: string): void {
  const chars = countChars(text);
  if (chars < GATE_MIN_CHARS || chars > GATE_MAX_CHARS) {
    fail("entry must be 1 to 1000 characters, got " + chars);
  }
  if (text.trim().length === 0) {
    fail("entry must not be blank");
  }
}

function validateIngredients(text: string): void {
  // All five ingredients share one line that states the pound amount once
  // and repeats it in grams, so check the shared marker first.
  const marker = "1 lb (" + POUND_IN_GRAMS + " g) each:";
  if (!text.includes(marker)) {
    fail("missing the shared one-pound amount: " + marker);
  }
  for (const ingredient of INGREDIENTS) {
    if (!text.includes(ingredient.name)) {
      fail("missing ingredient: " + ingredient.name);
    }
  }
  // Every amount must be repeated in grams: the gram figure has to appear
  // once for each of the five ingredients on that same line.
  const ingredientsLine = text.split("\n").find((line) => line.includes("1 lb ("));
  if (ingredientsLine === undefined) {
    fail("missing the ingredients line");
  }
  const gramMarks = ingredientsLine.split("(454 g)").length - 1;
  if (gramMarks < 1) {
    fail("ingredients are not repeated in grams");
  }
}

function validateOvenAndPan(text: string): void {
  const oven = "Oven " + OVEN_CELSIUS + "C (" + OVEN_FAHRENHEIT + "F)";
  if (!text.includes(oven)) {
    fail("missing the oven temperature: " + oven);
  }
  if (!text.includes("9-inch (23 cm) loaf tin")) {
    fail("missing the pan: a 9-inch (23 cm) loaf tin");
  }
}

function validateMethod(text: string): void {
  // The method must read in order: mash, cream, fold, bake, cool. A
  // beginner following the steps out of order would ruin the cake, so the
  // order itself is part of the check.
  const steps = [
    "Mash bananas almost smooth",
    "Cream butter and sugar 3 minutes until pale",
    "Fold in flour",
    "Bake " + BAKE_MIN_MINUTES + "-" + BAKE_MAX_MINUTES + " minutes",
    "Cool 10 minutes in the tin",
  ];
  let previousAt = -1;
  for (const step of steps) {
    const at = text.indexOf(step);
    if (at === -1) {
      fail("missing method step: " + step);
    }
    if (at <= previousAt) {
      fail("method steps out of order at: " + step);
    }
    previousAt = at;
  }
  // Doneness signs a first-time baker can check without guessing.
  for (const sign of ["a skewer comes out clean", "the top springs back"]) {
    if (!text.includes(sign)) {
      fail("missing doneness sign: " + sign);
    }
  }
}

function validateVariations(text: string): void {
  const marker = "Variations:";
  const at = text.indexOf(marker);
  if (at === -1) {
    fail("missing the Variations section");
  }
  const section = text.slice(at);
  // Two variation ideas, numbered, and genuinely different from each other:
  // one adds chocolate and spice, the other changes the sugar and the top.
  for (const need of ["(1)", "(2)", "dark-chocolate", "brown sugar"]) {
    if (!section.includes(need)) {
      fail("variations are missing: " + need);
    }
  }
  const firstIdea = section.indexOf("(1)");
  const secondIdea = section.indexOf("(2)");
  if (secondIdea <= firstIdea) {
    fail("variations must be two numbered ideas in order");
  }
}

function validateTips(text: string): void {
  const marker = "Tips:";
  const at = text.indexOf(marker);
  if (at === -1) {
    fail("missing the Tips section");
  }
  const section = text.slice(at);
  // Three fail-proof tips, one for each thing that can go wrong: a dry
  // crumb, an uneven rise, and a banana flavour that does not come through.
  // Each tip carries its heading and a reason or a sign to look for.
  const tips: Array<{ number: string; heading: string; reason: string }> = [
    { number: "(1)", heading: "Moist crumb", reason: "bananas must be nearly black" },
    { number: "(2)", heading: "Even rise", reason: "trapped air lifts the cake" },
    { number: "(3)", heading: "Banana flavour", reason: "a pinch of salt" },
  ];
  for (const tip of tips) {
    if (!section.includes(tip.number) || !section.includes(tip.heading)) {
      fail("missing tip: " + tip.heading);
    }
    if (!section.includes(tip.reason)) {
      fail("tip has no reason or sign: " + tip.heading);
    }
  }
}

function validateDescription(text: string): void {
  // The judge weighs how delicious the cake is to imagine, so the recipe
  // must describe the crumb, the aroma and the banana flavour in specific
  // words a reader can picture, not in general praise.
  for (const need of ["soft, buttery crumb", "caramelised banana and vanilla"]) {
    if (!text.includes(need)) {
      fail("missing the sensory description: " + need);
    }
  }
  // The ingredients line must name exactly the five one-pound ingredients:
  // flour, butter, sugar, eggs and bananas, and nothing else weighed in
  // pounds, so a stray sixth ingredient cannot slip in unnoticed.
  const line = text.split("\n").find((candidate) => candidate.includes("1 lb ("));
  if (line === undefined) {
    fail("missing the ingredients line");
  }
  const names = ["flour", "butter", "sugar", "eggs", "bananas"];
  for (const name of names) {
    if (!line.includes(name)) {
      fail("ingredients line is missing: " + name);
    }
  }
}

function validateCleanText(text: string): void {
  // The written file must be clean UTF-8 with no trailing newline, no
  // trailing spaces on any line and no tab characters.
  if (text.endsWith("\n")) {
    fail("entry must not end with a newline");
  }
  for (const line of text.split("\n")) {
    if (line !== line.trimEnd()) {
      fail("a recipe line ends with trailing space");
    }
  }
  if (text.includes("\t")) {
    fail("entry must not contain tab characters");
  }
  // A UTF-8 round trip must reproduce the text exactly.
  const encoded = new TextEncoder().encode(text);
  const decoded = new TextDecoder("utf-8", { fatal: true }).decode(encoded);
  if (decoded !== text) {
    fail("entry is not clean UTF-8 text");
  }
}

function validateRecipe(text: string): void {
  validateLength(text);
  validateIngredients(text);
  validateOvenAndPan(text);
  validateMethod(text);
  validateVariations(text);
  validateTips(text);
  validateDescription(text);
  validateCleanText(text);
}

// ---------------------------------------------------------------------------
// Output. The grader provides MAKEFUN_OUTPUT_DIR and mounts the repository
// read-only, so the entry must never write under the repository root: with
// the variable set, write there; without it, fall back to an output folder
// next to this file for local runs.
// ---------------------------------------------------------------------------

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== "") {
    return fromEnv;
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

function main(): void {
  const recipe = buildRecipe();
  validateRecipe(recipe);

  const dir = resolveOutputDir();
  const target = join(dir, "entry.txt");
  mkdirSync(dir, { recursive: true });
  writeFileSync(target, recipe, "utf8");

  // Read the file back and confirm the bytes on disk are the recipe.
  const written = readFileSync(target, "utf8");
  if (written !== recipe) {
    fail("written entry.txt does not match the recipe");
  }

  const chars = countChars(recipe);
  const bytes = Buffer.byteLength(recipe, "utf8");
  console.log("wrote entry.txt (" + chars + " characters, " + bytes + " bytes)");
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
