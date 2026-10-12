# Canonical Chibi hero family

Style references: `bo/bo-idle.png`, `miu/miu-idle.png`, `dino/dino-idle.png`. Preserve their approved identities and costumes. Each additional hero has its own independent full-body model; action art references only that hero's model to preserve identity. The character reference sheet and screen mockups are design references, never runtime pixel sources.

Shared art prompt: warm 2D Chibi Storybook, oversized round head about half total body height, large expressive brown eyes, peach cheeks, short rounded limbs, chocolate-brown #5C3D2E outlines, matte warm pastel cel shading, transparent alpha outside the character, entire body and accessories visible, no UI/text/locks/environment, no 3D/plastic/realistic face.

Identity, action/frame and consumer contracts: [character-asset-family.md](../../../../../../../docs/phases/phase-01-mvp-client/character-asset-family.md). The shared manifest owns canonical file IDs, revision, alpha bounds, anchors and review status. Exact prompts and generator source live in each sibling `.prompt.md`. Selectability is controlled separately by `packages/shared-types/src/avatars.ts`; art availability does not bypass validation or Founder Canvas review.
