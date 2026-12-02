# One Pound, One Perfect Banana Cake

[![make.fun](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![rank](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/wantakimax6/one-pound-one-perfect-banana-cake/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)
[![reward](https://make.fun/badge/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5/wantakimax6/one-pound-one-perfect-banana-cake/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5)

One complete classic banana cake recipe built on one pound each of flour, butter, sugar, eggs and very ripe bananas — every amount in pounds and grams, with mixing and baking steps, two variation ideas and three fail-proof tips. 993 characters, under the 1000-character cap:

> One Pound, One Perfect Banana Cake
>
> 1 lb (454 g) each: plain flour, soft butter, caster sugar, eggs (8 large), very ripe bananas (3-4, skins black).
> Oven 180C (350F). Grease and line a 9-inch (23 cm) loaf tin.
> Mash bananas almost smooth. Cream butter and sugar 3 minutes until pale. Beat in eggs one at a time, then bananas, 1 tsp vanilla.
> Fold in flour and 1 tsp baking powder just until no dry streaks remain.
> Bake 55-60 minutes until a skewer comes out clean and the top springs back. Cool 10 minutes in the tin, then turn out.
> Slice into a soft, buttery crumb, damp with banana, smelling of caramelised banana and vanilla.
> Variations: (1) fold in 100 g dark-chocolate chunks and cinnamon; (2) swap in brown sugar and top with sliced banana and honey.
> Tips: (1) Moist crumb - bananas must be nearly black, or the cake bakes dry. (2) Even rise - cream butter and sugar until truly pale; trapped air lifts the cake. (3) Banana flavour - mash well and add a pinch of salt to wake up the taste.

## About this entry

Entry for the make.fun bounty [One Pound, One Perfect Banana Cake](https://make.fun/bounty/u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5).

`main.ts` (Node standard library only) writes the recipe above to `output/entry.txt`. Before writing, it validates the recipe against the bounty brief: all five one-pound ingredients in pounds and grams, oven temperature and pan, the method steps in order with doneness signs, two genuinely different variations, three fail-proof tips (moist crumb, even rise, banana flavour), the sensory description, and the 1–1000 character gate. It writes to `$MAKEFUN_OUTPUT_DIR` when set, so it works with the grader's read-only repository mount. Run it from anywhere:

```sh
node main.ts
```
