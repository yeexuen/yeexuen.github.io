# Supplied Guide artwork — 2026-11-03

The four `*-steps-clay-v2.webp` runtime URLs and corresponding `*-steps.webp`
aliases now use the player's supplied Cottage, Garden, Farm and Market teaching
strips. Source hashes are recorded in `../supplied-art-manifest.json`.

Only transparent margins, canvas fit and WebP encoding are normalized. No new
illustrations or labels were generated. Steps, timing, output, selling prices,
storage, level comparisons and upgrade materials remain live HTML driven by
`src/game/islandGuide.ts` and the existing game configuration.

Run `scripts/import-supplied-art.py SOURCE_DIRECTORY` with Pillow to reproduce
the 1200 × 450 transparent assets. Existing Guide layout and game rules are
unchanged.
