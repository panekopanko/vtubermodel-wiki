---
title: "Head & Body Parameters"
seoTitle: "Live2D Head & Body Parameters: Rotation & Movement"
description: "Live2D head and body parameter reference: Angle X/Y/Z rotation, body sway, breathing, position parameters, and rigging chains."
weight: 350
---
## Head turns

| Type | Description |
|------|-------------|
| **Rotation** | Parts arc around a pivot. More 3D, harder to rig |
| **Shifting** | Parts slide in a line. Simpler and flatter |

Most rigs mix both: rotation for hair and ears, shifting for the nose and mouth on X.

- **Angle X (yaw):** stay under ~25° at the extremes or the nose bridge clips. The far eye and brow compress, the near ones widen, the nose shifts against the turn, and hair lags behind via physics.
- **Angle Y (pitch):** the chin tucks looking down and the neck lengthens looking up. Eyes rise slightly looking up; irises drop looking down. Hair falls with gravity.
- **Angle Z (roll):** usually driven by physics from body sway. Ears, hair and accessories hang against the tilt.

## Body

```
BODY ROT X → Torso X → Shoulder X
                ↓
            Pelvis X → Leg X
```

Body X drives the chain. Make torso, shoulders and pelvis output params with offset timing so the body feels heavy.

- **Body Y (bounce):** ±0.5–1 for breathing, large negative values for landing a jump. Connect hair and chest physics.
- **Body Z (lean):** usually the most visible motion. Drive Angle Z from it with a small multiplier so the head follows.

## Position and scale

| Parameter | Use |
|-----------|-----|
| POS X | Sway left/right |
| POS Y | Float up/down |
| POS Z | Move closer or further (driven slowly, fakes breathing) |
| SCALE | Whole-model zoom, handy for emote close-ups |

While animating, lock params temporarily to isolate changes, and plan how motions layer: breathing, idle sway, speaking, then expressions.
