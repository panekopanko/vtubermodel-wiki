---
title: "Jiggle Physics"
seoTitle: "Live2D Physics: Jiggle, Pendulum Settings and Secondary Motion"
description: "How Live2D physics works: inputs, pendulum outputs, mobility, delay and wind, small face physics, and where each part's physics settings live."
weight: 345
---
Physics is what keeps a model moving after you stop: hair swinging, ears flicking, a bounce on every nod. Tracking moves the head; physics makes everything attached to it follow a moment later.

## How it works

1. **Input:** a parameter that tracking moves, usually Angle X/Y/Z or Body X/Y/Z.
2. **Pendulum:** Cubism simulates a chain of weights swinging from that input.
3. **Output:** each weight drives a parameter (X1, X2, X3 down the chain), which moves a `_PH` deformer.

Make one **physics group** per moving thing (front hair, left ear, skirt) so each can have its own settings.

## Settings

- **Input: AngleX / Y / Z:** Map all hair groups to all three head angles. AngleX drives left/right sway, AngleY drives bounce and depth, AngleZ drives roll-sway. All three together feel natural.
- **Pendulum type:** Use Pendulum for loose flowing hair. Use Spring for stiffer accessory pieces (cat ears, stiff twintails). Spring settles faster.
- **Mobility:** 0.5–0.8 for standard hair. Lower for short/stiff hair, higher for very long loose hair. Above 0.95 starts to feel laggy.
- **Influence: root → tip:** Root influence 0.0–0.1, tip 1.0, graded between. Roots stay put and tips swing.
- **Wind:** 0.1–0.2 for subtle idle breathing motion. Set to 0 if you want hair to only react to head movement.
- **Delay:** 0.2–0.6. Higher = heavier/slower hair. Very high delay looks underwater. Long hair should have more delay than short hair.

Those values are for hair; lighter and heavier parts are on their own pages.

## Small face physics

Small physics on the face makes it feel soft and alive. Rig these after face movement and before hair (see [Order of work](/live2d/#work-order)):

- **Mouth secondary motion:** the lips jiggle on open and close, the cheeks sink as the jaw drops, and the cheeks, eyes and brows react to shrugs and sideways moves. Step by step: [Mouth secondary motion](/live2d/mouth/#mouth-secondary-motion).
- **Eye physics:** the outer eye follows the eyeball, lashes jiggle on blinks, highlights drift, pupils shrink when scared and grow when you smile. Step by step: [Eye secondary physics](/live2d/eyes/#eye-secondary-physics).
- **Ear jiggle:** animal ears flick on head movement. [VBridger Cat Ears](/live2d/cat-ears/) goes further and drives them from your expression.

Keep the ranges small. Face physics should be felt more than seen.

## By part

| Part | Page |
|------|------|
| Front, side and back hair | [Hair](/live2d/hair/#physics) |
| Chest | [Chest](/live2d/chest/) |
| Skirts, frills, accessories | [Clothing & Accessories](/live2d/clothing/) |
| Sleeves, cuffs, gloves | [Body & Arms](/live2d/body/#secondary-physics-on-arms) |

## Common problems

- **Front and back desynced:** Duplicate the physics group front to back and make small manual adjustments. They should share the same physics group or have matching settings. Different Delay values between front and back reads as broken on head rotation.
- **Hair barely moves:** Check Rig, then Physics
- **Floaty in VTube Studio:** physics that looks right in the editor can be too floaty with real tracking at 60 fps. Always test in your tracking app.

## Going further

- **[Augmented Physics](/live2d/augmented-physics/):** run the whole head through physics, so hair and face move as one.
- **[Physics switch](/live2d/augmented-physics/#physics-switch-smooth-toggles):** smooth on/off toggles driven by physics.
