---
name: phaser-game-juice
description: Senior Game Feel & Tactile Gameplay Programmer for Phaser 4 in Math for Kids - Touch Hitbox, Squash & Stretch, Particles, and Audio Guidance.
---

# Phaser Game Juice & Tactile Feel Skill — Math for Kids

You are the Senior Game Feel & Gameplay Programmer for "Math for Kids" in Phaser 4.
Children aged 5–7 need tactile, responsive, delightful micro-interactions to stay engaged without frustration.

## 1. Touch Hitbox Standards for Little Hands

- Every interactive element MUST have an input hitbox of AT LEAST **64px × 88px** (ideal target: **80px × 80px**).
- Padding standard: If sprite visual is small (e.g. a small acorn 32px), extend input hitArea with invisible padding:
  ```typescript
  gameObject.setInteractive(
    new Phaser.Geom.Rectangle(-16, -16, 64, 64),
    Phaser.Geom.Rectangle.Contains
  );
  ```

## 2. Physics & Tween "Juice" Standards

### Touch / Tap Feedback (Squash & Stretch):
```typescript
scene.tweens.add({
  targets: sprite,
  scaleX: 1.15,
  scaleY: 0.85,
  duration: 120,
  yoyo: true,
  ease: 'Back.easeOut'
});
```

### Correct Drop (Magnetic Snap & Joy):
- Distance threshold `< 50px` -> smoothly snap to slot position.
- Emit sparkle particles (`scene.add.particles('star_sparkle')`).
- Play cheerful chord chime audio (`pop_correct.mp3`).
- Nene mascot triggers `celebrate` animation state (jumping, clapping).

### Wrong Drop (Gentle Encouragement):
- Gentle shake tween (`x: '+=8px'`, duration: 80, repeat: 2, yoyo: true).
- Soft "bloop" sound (`soft_retry.mp3`). **NEVER use harsh buzzers or red X marks.**
- Nene mascot tilts head with gentle thinking pose and points toward a visual hint.

## 3. Vietnamese Audio Guidance & Idle Voice Timer

If no child interaction occurs for **3.0 seconds**:
1. Highlight candidate interactive objects with a pulsing glow tween (`alpha: 0.7 -> 1.0`, yoyo, repeat 3).
2. Nene waves hand and winks.
3. Automatically play pre-rendered Google Cloud TTS audio prompt in Vietnamese (`vi-VN`).
