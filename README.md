# The Product Photo Prompt Formula

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](https://github.com/jehan771/product-photo-prompt-formula/blob/main/LICENSE)
[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue.svg)](https://make.fun/competitions/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![GitHub repo](https://img.shields.io/badge/github-jehan771%2Fproduct--photo--prompt--formula-black.svg)](https://github.com/jehan771/product-photo-prompt-formula)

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
