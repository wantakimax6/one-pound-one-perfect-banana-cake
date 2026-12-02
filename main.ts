// One Pound, One Perfect Banana Cake
//
// One complete classic banana cake recipe built on one pound each of
// flour, butter, sugar, eggs and very ripe bananas, every amount repeated
// in grams, with mixing and baking steps (times and temperatures), two
// variation ideas and three fail-proof tips. This program writes exactly
// that recipe text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// The gate requires UTF-8 text of 1 to 1000 characters.
// Node standard library only; run it from any working directory:
//
//   node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RECIPE = "One Pound, One Perfect Banana Cake\n\n1 lb (454 g) each: plain flour, soft butter, caster sugar, eggs (8 large), very ripe bananas (3-4, skins black).\nOven 180C (350F). Grease and line a 9-inch (23 cm) loaf tin.\nMash bananas almost smooth. Cream butter and sugar 3 minutes until pale. Beat in eggs one at a time, then bananas, 1 tsp vanilla.\nFold in flour and 1 tsp baking powder just until no dry streaks remain.\nBake 55-60 minutes until a skewer comes out clean and the top springs back. Cool 10 minutes in the tin, then turn out.\nSlice into a soft, buttery crumb, damp with banana, smelling of caramelised banana and vanilla.\nVariations: (1) fold in 100 g dark-chocolate chunks and cinnamon; (2) swap in brown sugar and top with sliced banana and honey.\nTips: (1) Moist crumb - bananas must be nearly black, or the cake bakes dry. (2) Even rise - cream butter and sugar until truly pale; trapped air lifts the cake. (3) Banana flavour - mash well and add a pinch of salt to wake up the taste.";

function checkRecipe(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  // The gate counts characters, so count Unicode code points rather than
  // the UTF-16 code units String.length reports.
  const chars = Array.from(text).length;
  if (chars < 1 || chars > 1000) {
    throw new Error("entry must be 1 to 1000 characters, got " + chars);
  }
  // Every amount must appear in pounds and in grams.
  for (const need of ["1 lb (454 g)", "180C", "55-60 minutes"]) {
    if (!text.includes(need)) {
      throw new Error("entry is missing required detail: " + need);
    }
  }
  // Two variations and three fail-proof tips must be present.
  for (const need of ["Variations:", "Tips:", "Moist crumb", "Even rise", "Banana flavour"]) {
    if (!text.includes(need)) {
      throw new Error("entry is missing required section: " + need);
    }
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== "") {
    return fromEnv;
  }
  return join(dirname(fileURLToPath(import.meta.url)), "output");
}

checkRecipe(RECIPE);

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), RECIPE, "utf8");
console.log("wrote entry.txt (" + Array.from(RECIPE).length + " characters)");
