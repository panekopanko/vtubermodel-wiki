---
title: "Universal Parameters"
seoTitle: "Live2D Universal Parameters: Standard IDs & Ranges"
description: "Reference for Live2D universal parameters: standard parameter IDs, input/output ranges, and the spec every Live2D rig follows."
weight: 330
---
Standard parameters shared by most Live2D models.

## Input parameters

Tracking drives these, and physics passes them on to output parameters. Don't keyframe art directly to inputs; let the outputs do it.

| Parameter | Range | Notes |
|-----------|-------|-------|
| ANGLE X | -30 to 30 | Head yaw (left/right) |
| ANGLE Y | -30 to 30 | Head pitch (up/down) |
| ANGLE Z | -30 to 30 | Head roll (tilt) |
| BODY ROT X | -10 to 10 | Body sway left/right |
| BODY ROT Y | -10 to 10 | Body sway up/down |
| BODY ROT Z | -10 to 10 | Body twist |
| POS X / Y / Z | varies | Whole-body position |

## Output parameters

Driven by inputs. Add depth enhancement here: parts grow slightly when facing the camera and shrink when turned away. See [Augmented Physics](/live2d/augmented-physics/).

## Linking face to head

Decide which face params change with head angle, e.g. eye shape shifts slightly with Angle Y and brows ride Angle Z. These links make a rig feel alive.
