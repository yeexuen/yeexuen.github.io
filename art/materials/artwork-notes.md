# Requirements dialog artwork

## Shared resources update — 2026-11-03

`clay-resources-v2.webp` now contains the four supplied PNGs: Golden seedling
coin, Honey-toned sawn log bundle, Rounded stone duo and Stacked Slate Iron
Ingots. The 1254px atlas size, runtime URL, four crop rectangles and shared inset
are retained. Every resource uses its measured transparent content bounds and
fits its original rectangle, so consumers keep the same icon slots. See
`../supplied-art-manifest.json` and `scripts/import-supplied-art.py`.

The separate requirements-building atlas described below is unchanged.

Generated with the native image_gen tool (generate mode), 2 November 2026.

Prompt: Create a production game UI icon sprite atlas with true transparent alpha, four columns and two rows. Soft premium cozy 3D rendered clay/plastic farm-game style, rounded sculpted shapes, warm cream highlights, forest and sage greens, golden light and soft contact shadows. No outlines, text, frames or background. First row: orange-roof cottage with teal door; raised vegetable bed; teal-roof chicken coop; orange-and-cream market stall. Second row: golden leaf coin; cream gift with coral ribbon; cream calendar with coral top and sprout; green sprout. Center each isolated icon in its cell with generous clear margins.

Delivered atlas: 1774 × 887 pixels, four columns × two rows, square cells. Runtime file: `requirements-atlas-v1.webp` (quality 86, alpha quality 100; format conversion only). The original PNG is preserved locally as `requirements-atlas-v1.png` and is excluded from the publication copy.

Local original generation: `/Users/yeexuen/.codex/generated_images/01a158f0-ecb4-7223-b696-581d365a6b18/exec-eaf12d1f-e6b5-4e48-85dd-3cea48883e18.png`.

This is decorative artwork only. Counts, progress, prerequisites, close controls and navigation are live UI.
