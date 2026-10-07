# Author apology action and speech bubble

## Consumers and identity

Canonical extension of `author_chibi` for `02/world-overview`. Reuse `author_idle` from landing; the author is a guest NPC and does not replace the child's `chosenAvatarId`. Inventory: existing idle/close button reused; missing bow action and empty speech bubble generated independently. Attached example 3 is layout inspiration only; no mockup pixels used.

## Bow generation prompt

Use case: identity-preserve. Asset type: transparent game character action sprite. Create one new full-body pose of EXACTLY the chibi author in `author-idle-v1.png`: same short dark brown swept hair, green cardigan with buttons, cream shirt, brown trousers, cream sneakers, proportions and hand-painted warm Chibi Storybook chocolate brown #5C3D2E outlines. Sincere Japanese apology bow facing the viewer, torso bending forward 40 degrees from the hips, head lowered so top of hair visible, eyes closed/downward, arms straight with hands resting together in front of thighs, feet together planted. Gentle friendly author, no tears. Whole body visible, centered transparent margin, no floor/background, props, lettering or speech bubble. Single character, clean alpha.

Output: `author-bow-v1.png`, 970×1621; alpha content frame (108,64,781,1489), foot pivot (0.5,1). ImageGen output `exec-4dd492ed-d7c1-4169-b597-e70ea6b2895f.png`. Source retained unchanged. Runtime bow height 88% of idle height, same foot baseline.

## Speech bubble generation prompt

One empty speech bubble UI sprite for a warm hand-painted 2D Chibi Storybook game. Wide horizontal soft rounded rectangle about 3:1, light pastel mint #C6EED9 interior, hand-drawn chocolate brown #5C3D2E 3–4px outline. Short speech tail pointing down near the right end. Huge clean empty interior for dynamic text and generous padding. Isolated actual transparent alpha, no text, letters, symbols, characters, decorative icons, shadow or watermark. Single standalone asset, front orthographic view.

Output: `props/ui/author-speech-bubble-v1.png`, 2172×724; alpha content frame (34,89,2104,557). ImageGen output `exec-de02f2ca-3a2d-4d59-82b3-482e21b7c0a2.png`. Text stays inside the upper 84% body with horizontal inset 8%; height follows wrapped text, tail remains separate.

## Animation contract

350ms initial anticipation → 450ms idle/bow blend → 1300ms bow hold → 450ms upright return → 650ms rest, repeating continuously while the popup is open. Reduced motion shows the static bowed pose. Speech remains fixed just above the head. Resize reflows text and preserves current pose; close/Escape/shutdown remove owned tweens, listeners and voice. Visual/Canvas acceptance is tracked only in CHANGELOG.
