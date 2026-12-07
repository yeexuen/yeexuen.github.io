# Marketplace basket — 2026-11-05

Right sidebar uses the supplied Gilded Harvest Shopping Basket.png, imported as marketplace-basket.webp with the same 256px canvas and 236px visible bounds as Missions and Guide. Existing shared navigation dimensions remain unchanged.

# Supplied island menu update — 2026-11-03

The current `missions`, `guide` and `marketplace` WebP files (including the
`-cozy-v2` runtime names) now use the player's supplied PNGs: Honey Clipboard
with Green Check, Open field guide with sprout, and Red tomato market stall.
`map.webp` and `map-cozy-v2.webp` retain the supplied folded-map icon as an unused
extra; no fourth menu entry was added. Imports preserve alpha, normalize only
transparent margins and encode at 256px. See `../supplied-art-manifest.json`
for original filenames and hashes, and `scripts/import-supplied-art.py` to repeat.

The following describes the superseded artwork only.

## Earlier menu — 2026-11-02

Generated using the built-in imagegen tool, following the player's wooden-label game menu reference. Each standalone transparent PNG is retained under Codex generated_images; the project uses 192px alpha-preserving WebP copies (about 47KB total).

Shared prompt: Use case: stylized-concept. Asset type: transparent cutout game HUD icon, one standalone icon only. Cozy farm island mobile game Questland. Hand-painted storybook game UI with chunky warm dark-brown outlines, subtle dimensional shading, rounded forms, rich amber highlights, cream and forest green palette. Front-facing slightly three-quarter view. Strong silhouette readable at 64 pixels. Occupy central 80% of square image. Actual transparent background. No scenery, no border, no surrounding card, no writing, no label plaque, no watermark.

- `missions.webp`: One rolled parchment quest scroll, folded edges with a bright amber wax seal and a large bold gold exclamation mark on its cream page, two little green leaves at base.
- `guide.webp`: One open thick storybook with forest-green leather cover, ivory pages, golden page edges, a little bookmark ribbon, and a simple embossed green sprout drawing in the center.
- `marketplace.webp`: One small wooden farmer market stall with a coral red and cream striped canvas awning, wooden counter, a woven produce basket with a ripe tomato and green leaves. No text.

The labels are live HTML text on wooden plaques. Buttons remain keyboard/touch accessible and all three retain their existing actions.

## Questland style correction — 2026-11-02

The first set followed the sample's fantasy painting style too literally. The active assets are now `missions-cozy-v2.webp`, `guide-cozy-v2.webp`, and `marketplace-cozy-v2.webp`. Created with built-in imagegen using the previous icon as an edit target and the EXISTING `art/journal/storybook.webp` and `guide/cottage-1.webp` as the visual style references. Originals are preserved. The UI uses live cream rounded labels and sage text matching the resource HUD and settings controls.

Shared edit prompt: Restyle image 1 ONLY, preserving its role as a standalone transparent game menu icon. Images 2 and 3 are style references from the EXISTING Questland game and must set the art direction: soft matte toy-like 3D / lightly faceted low-poly forms, rounded friendly silhouettes, gentle diffuse daylight, warm ivory, muted sage green, light honey beige wood, soft coral. Match the simple cozy cottage and storybook, not a fantasy RPG. Remove ALL dark outlines, inked edges, painted brush texture, gold metal, shiny jewels, red wax seals, ornate decorations and dramatic shadows. Use simple broad surfaces, few readable details. No lettering, no label plaque, no card/frame, no scenery, no extra objects. Transparent alpha background. Center whole silhouette, generous clean margin. It must look like it belongs to the existing Questland island at a 64px icon size.

- Missions: one clean rounded ivory quest parchment with a large sage-green checkmark and a small soft coral ribbon at its bottom. Light beige rolled edges; no brown contour.
- Guide: one open simple rounded storybook: muted sage/teal cover, warm ivory pages, a single small raised green sprout illustration. No gold fittings or page ornament.
- Marketplace: one miniature market stand with a softly faceted light beige wooden counter, muted coral-and-ivory striped awning, and one small tomato with a green leaf on the counter. Use exactly the cozy island cottage reference's matte simple materials.
