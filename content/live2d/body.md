---
title: "Body & Arms"
seoTitle: "Live2D Body and Arm Rigging: Body Sway, Breathing, Arms"
description: "Rigging the body and arms in Live2D: body rotation chain, breathing, position and scale, arm parameters, hand poses and sleeve physics."
weight: 370
---
The body comes last, after the face and hair. It's large and simple, but it carries the weight of the whole model.

**The art:** draw the neck tall, up to about nose height, and keep the forearm, upper arm and hand separate with the joints fully drawn. Example layers: [Art: Body & Arms](/live2d/art/body/).

## Body

```
BODY ROT X → Torso X → Shoulder X
                ↓
            Pelvis X → Leg X
```

Body X drives the chain. Make torso, shoulders and pelvis output params with offset timing so the body feels heavy.

- **Body Y (bounce):** ±0.5–1 for breathing, large negative values for landing a jump. Connect hair and chest physics.
- **Body Z (lean):** usually the most visible motion. Drive Angle Z from it with a small multiplier so the head follows.

**Make it look 3D.** When the body turns, deform it with perspective instead of sliding it flat: the near side widens, the far side narrows, and the shoulders, chest and waist curve around the turn.

{{< video id="veayXrSj19A" title="Techniques for making a character look 3D" author="MosoUriya妄想販售屋" authorUrl="https://www.youtube.com/@mosouriya" note="Chinese. Highlights from a Live2D course livestream on giving body deformation depth" >}}

## Position and scale

| Parameter | Use |
|-----------|-----|
| POS X | Sway left/right |
| POS Y | Float up/down |
| POS Z | Move closer or further (driven slowly, fakes breathing) |
| SCALE | Whole-model zoom, handy for emote close-ups |

## Arms

Arms in Live2D are driven by parameters, not physics. Physics is applied to sleeves and accessories on the arm, not the arm itself. This section covers both arm parameter rigging and the secondary physics that lives on it.

### Arm parameter rigging

- **ArmL / ArmR:** Standard arm params go from -1 (arm down) to 1 (arm raised). Rig at -1, 0, and 1 keyframes minimum. Add 0.5 for a mid-raise if the design needs it.
- **ArmLAngle / ArmRAngle:** Rotation of the elbow and lower arm. Used for pointing, waving, and pose variety. Rig -30° and +30° from neutral.
- **Hand poses:** Separate params for open, fist, pointing and peace sign. Keep them as blend params so they combine.
- **Wrist rotation:** Param for wrist twist if the design shows both sides of the hand. Often omitted for simple designs. Critical for any hand that flips orientation.
- **Arm-to-body connection:** The shoulder joint is the hardest part of arm rigging. Avoid stretching by using a rotation deformer at the shoulder with separate weight painting for the armpit area.

### Secondary physics on arms

{{< video id="BTYjaX8qRlw" title="Tips on how to create smooth arm physics in Live2D" author="Koumori's Workshop" authorUrl="https://www.youtube.com/@koumorisworkshop" note="Smooth arm physics, shown on a commissioned VTuber model" >}}


{{< physics-presets only="sleeve" >}}

- **Sleeve flutter:** Wide or flowing sleeves get a short Pendulum chain (2–3 segments) mapped to ArmL/ArmR input. Mobility 0.3–0.5, short Delay.
- **Cuff accessories:** Wristbands, bangles and cuffs: Spring, 1–2 segments, Mobility 0.4, mapped to ArmLAngle.
- **Ribbons on arms:** Same as body ribbons but mapped to the arm parameter instead of body angle. Make sure the physics group input matches what actually drives the arm.
- **Glove physics:** Long gloves need a slow Spring (Mobility 0.2–0.3) on the top edge. Keep the wrist mostly still.

### Common arm problems

- **Shoulder gap on raise:** Add keyframes at 0.5 arm raise specifically to close the gap. The shoulder mesh needs to compress inward toward the neck as the arm rises.
- **Elbow pin on rotation:** Use a rotation deformer at the elbow pivot, not a translate. Translating the forearm forward/back on angle change causes the elbow to drift.
- **Hand clipping into body:** Add a body collision group. If the model is always facing front, a simpler fix is to use expression overrides that limit the arm range when facing specific directions.

## Toggles, animations and finishing touches

- **Toggles:** outfit pieces, props and alternate poses go on their own parameters, switched by VTube Studio hotkeys.
- **Animations:** idle motions and hotkey animations layer in this order: breathing, idle sway, speaking, then expressions.
- While animating, lock params temporarily to isolate changes.
