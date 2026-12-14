// The Product Photo Prompt Formula
// One reusable fill-in prompt: swap only [PRODUCT]. Every photographic
// decision is preset as a labelled slot (angle, lens, lighting,
// background, style) so a seller pastes it into an image tool as-is.
// The filled example mirrors the formula exactly on an amber serum
// bottle, proving the single swap resolves into a shootable scene.
import { mkdirSync, writeFileSync } from "node:fs";

const formula =
  'Swap [PRODUCT]: "[PRODUCT], centered, square crop, margins, straight verticals. ' +
  "Angle: 3/4, slightly above. Lens: 100mm macro f/8, tack-sharp. " +
  "Lighting: large softbox upper-left, fill right, rim light. " +
  "Background: matte white (pale grey if white), soft shadow. " +
  "Style: photorealistic e-commerce, true color, honest scale. " +
  'No hands, props, text, watermark, warped label, fake reflections."';

const example =
  'Example: "Amber serum bottle, black cap, label, centered, square crop, margins, straight verticals. ' +
  "Angle: 3/4, slightly above. Lens: 100mm macro f/8, tack-sharp. " +
  "Lighting: large softbox upper-left, fill right, rim light. " +
  "Background: matte white, soft shadow. " +
  "Style: photorealistic e-commerce, true color, honest scale. " +
  'No hands, props, text, watermark, warped label, fake reflections."';

const entry = formula + "\n" + example + "\n";

// Gate: UTF-8 text, 1-780 characters, not only whitespace.
if (entry.length < 1 || entry.length > 780 || entry.trim().length === 0) {
  throw new Error(`entry outside gate: ${entry.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${entry.length} chars)`);
