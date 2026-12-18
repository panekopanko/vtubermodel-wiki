---
title: "Eyes & Brows"
seoTitle: "Live2D Eye Art Separation: Layer Example for Eyes and Brows"
description: "How to cut eyes and brows for Live2D: an example layer tree, how much to separate at each level, drawing tips and common mistakes."
weight: 283
---
Eyes are **tracked movement**, the foundation of the rig: blinks, winks, gaze and every expression. Cut them carefully. Rigging them: [Eyes & Brows](/live2d/eyes/).

## Example

```
[Eye_L]
  Eye_L_HL           highlight, on its own so it can drift
  Lash_Upper_L_Ln    upper lash line
  Lash_Upper_L       upper lash colour
  Lash_Lower_L
  Lid_Upper_L        eyelid skin (advanced)
  Pupil_L
  Iris_L             a full circle, even where the lids cover it
  EyeWhite_L         the iris is clipped to this in Cubism
[Eye_R]              same as Eye_L
Brow_L
Brow_R
```

`_L` is the character's left, on the right of your screen. See [Naming](/live2d/#naming).

## How much to separate

| Level | Layers | You get |
|-------|--------|---------|
| **Beginner** | Eye whites, irises, upper lashes, brows | Blinks, gaze |
| **Medium** | Adds pupils, highlights, lower lashes | Winks, highlight jiggle, all standard expressions |
| **Advanced** | Adds upper and lower eyelids, lash lines split from lash colour | Smooth lid shapes, squints, PerfectSync eyes |

## Drawing it

- **Draw the iris as a full circle.** The lids hide part of it, but it slides around when you look sideways.
- **Make the eye white bigger than it looks.** It should reach under the lashes, so no gap opens when the eye moves.
- **Keep both eyes on separate layers,** mirrored while you draw (see [Drawing, then exporting](/live2d/art-separation/#drawing-then-exporting)).
- **Brows** can sit above or below the hair. Above reads clearly through bangs.

## Toggle layers

Expression toggles need their own art, kept out of the base eye so they can fade in on top:

```
[Toggle_Angry]
  Eye_Shadow_L       Multiply shadow over the eye
  Eye_Shadow_R
  Brow_Angry_L       or keyform the base brow instead
  Brow_Angry_R
  AngerMark
[Toggle_Sad]
  Eye_L_HL_Wet       extra watery highlights
  Eye_R_HL_Wet
[Toggle_Dead]
  Iris_L_Dull        flat iris with no pupil or highlight
  Iris_R_Dull
[Toggle_Tears]
  Tear_Well_L        along the lower lid
  Tear_Well_R
  Tear_Stream_L      down the cheek
  Tear_Stream_R
```

Draw tears and shadows in the full shape the eye can reach, so they still fit when the eye opens wide or the head turns. Rigging them: [Common toggles](/live2d/eyes/#common-toggles).

## Common mistakes

| Mistake | Result |
|---------|--------|
| Lashes merged with eye whites | No blink |
| Both eyes on one layer | No wink |
| Iris drawn only where it's visible | Gaps when looking sideways |
| Highlight merged into the iris | Highlight slides with the pupil and can't drift |
| Lashes merged into the lid | Lashes can't jiggle on blinks |
