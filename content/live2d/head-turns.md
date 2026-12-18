---
title: "Head Turns"
seoTitle: "Live2D Head Turns: Angle X, Y, Z and Face Movement"
description: "Rigging Live2D head turns: Angle X/Y/Z, rotation vs shifting, XY corner order, linking the face to the head and depth."
weight: 340
aliases: ["/live2d/universal-parameters/", "/live2d/head-body-parameters/"]
---
Once the eyes, brows, mouth, nose and ears move on their own, the whole face learns to turn.

Example layers for the face, nose, ears and hairline: [Art: Face & Head](/live2d/art/face/).

## Input parameters

Tracking drives these. Physics passes them on to output parameters, so don't keyframe art directly to inputs; let the outputs do it.

| Parameter | Range | Notes |
|-----------|-------|-------|
| ANGLE X | -30 to 30 | Head yaw (left/right) |
| ANGLE Y | -30 to 30 | Head pitch (up/down) |
| ANGLE Z | -30 to 30 | Head roll (tilt) |
| BODY ROT X | -10 to 10 | Body sway left/right |
| BODY ROT Y | -10 to 10 | Body sway up/down |
| BODY ROT Z | -10 to 10 | Body twist |
| POS X / Y / Z | varies | Whole-body position |

The body parameters are covered on [Body & Arms](/live2d/body/).

## Rotation vs shifting

| Type | Description |
|------|-------------|
| **Rotation** | Parts arc around a pivot. More 3D, harder to rig |
| **Shifting** | Parts slide in a line. Simpler and flatter |

Most rigs mix both: rotation for hair and ears, shifting for the nose and mouth on X.

## Order

1. **XY corners** on the main face deformer: the four diagonal angles (up-left, up-right, down-left, down-right) first, then the edges fill in.
2. **XY2 corners** on specific parts that need their own correction (nose, mouth, eyes, ears).
3. **Z:** the head tilt.

Name each deformer by how it moves: `_XY`, `_XYZ`, `_3D`. See [Naming](/live2d/#naming).

## Each angle

- **Angle X (yaw):** stay under ~25° at the extremes or the nose bridge clips. The far eye and brow compress, the near ones widen, the nose shifts against the turn, and hair lags behind via physics.
- **Angle Y (pitch):** the chin tucks looking down and the neck lengthens looking up. Eyes rise slightly looking up; irises drop looking down. Hair falls with gravity.
- **Angle Z (roll):** usually driven by physics from body sway. Ears, hair and accessories hang against the tilt.

Turns open gaps at the face edges, behind the nose and inside the hair. Fill them with [back-face fill](/live2d/backface-fill/).

## Linking the face to the head

Decide which face params change with head angle, e.g. eye shape shifts slightly with Angle Y and brows ride Angle Z. These links make a rig feel alive.

**Depth:** output parameters can make parts grow slightly when facing the camera and shrink when turned away. [Augmented Physics](/live2d/augmented-physics/) takes this further by putting the whole head on physics.
