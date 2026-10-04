# Addition Village map background tile

- **Asset ID:** `addition_village_path_tile_v1`
- **Consumers:** `02/region-level-path?regionId=addition_village`; Phase 3 addition lesson and boss backdrops.
- **Source:** generated with the built-in image generator on 2026-10-04. The first output was discarded after visual inspection; the final edit used that image as a reference and requested matching left/right edges and chocolate-brown storybook contours. No mockup or screenshot was used.
- **Dimensions:** 1774 × 887; opaque RGB PNG. Preserve the source aspect ratio when tiling; runtime uses a bounded recycling pool.
- **Art direction:** cozy orchard village, fruit trees, cottages, stepping-stone trail across the lower third, open center band, soft gouache with rounded `#5C3D2E` contours. No text, UI, actor, answer, or symbols.
- **Review:** agent visual inspection complete; Founder map-tile seam/Canvas review pending. Do not mark art accepted before that review.

## Generation prompt

Edit this as a production background texture for a 2D kids' game. Keep the cozy orchard village theme, trail on the lower third, clear middle space, and pastel storybook gouache. Redraw it with rounded hand-inked contours in chocolate brown #5C3D2E around trees, cottages, fence and path; make it visibly match a soft Chibi Storybook game-art style. CRITICAL: convert the image into a truly seamless horizontal tile. The entire leftmost edge and rightmost edge must be pixel-identical at every y coordinate (same shapes, outlines, colors, texture). Blend and redesign border content so the edges meet perfectly; no edge-cut objects unless they continue exactly at the opposite edge. No text, no characters, no signs, no UI. Preserve a calm open gameplay region and fully opaque background.
