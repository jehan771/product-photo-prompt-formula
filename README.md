# The Product Photo Prompt Formula

[![make.fun · u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/jehan771/product-photo-prompt-formula/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/jehan771/product-photo-prompt-formula/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

One reusable fill-in AI image prompt formula that turns any small product
into a studio-quality e-commerce photo, plus one filled example.

Swap only `[PRODUCT]`. Every photographic decision is preset as a labelled
slot — angle (3/4, slightly above), lens (100mm macro f/8), lighting (large
softbox upper-left, fill right, rim light), background (matte white, pale
grey if the product is white), and style (photorealistic e-commerce, true
color, honest scale) — with negatives against hands, props, text, watermarks,
warped labels and fake reflections. The example resolves the same slots on an
amber serum bottle.

## Run

```sh
bun main.ts   # or: node --experimental-strip-types main.ts
```

Writes the formula + example (775 chars, inside the 1–780 gate) to
`/output/entry.txt`, deterministically.

## License

MIT — see [LICENSE](LICENSE).
