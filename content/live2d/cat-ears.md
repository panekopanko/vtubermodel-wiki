---
title: "VBridger Cat Ears"
seoTitle: "Live2D Cat Ears That React to Your Expression (VBridger)"
description: "Live2D cat ears that read your face and move like a real cat's: VBridger approx() formulas for angry and sad, Cubism tracking parameters, ear physics groups and VTube Studio linking."
weight: 411
---
These aren't ordinary cat ears with physics. They **read your expression** and move like a real cat's: up and twisted inward when you're angry, down and twisted inward when you're sad or scared.

> **Download:** [VBridger Cat Ears guide (.txt)](/downloads/vbridger-cat-ears.txt), the original write-up this page is based on.

How a cat's ears react was the starting point. Two expressions give the ears the most life:

| Expression | Ear height (Z) | Ear twist (X) |
|------------|----------------|---------------|
| **Angry** | Up | Inward |
| **Sad / scared** | Down | Inward |

## Overview

1. Create **ANGRY** and **SAD** formulas in VBridger.
2. Add them as blank **tracking parameters** in Live2D Cubism.
3. Use those parameters as **inputs for the ear physics**.
4. **Link** the VBridger outputs to the tracking parameters in VTube Studio.

**You need:** VBridger with the **Editor DLC**, on the **NVIDIA tracker beta** (Steam → right-click VBridger → Properties → Betas → `nvidia_tracker_beta`), and VTube Studio.

## 1. Formulas in VBridger

VBridger is used here instead of plain physics inputs because it has ready-made expression values to copy, and `approx()` to turn them into clean on/off signals. If your rig already uses VBridger for the mouth, it's no extra setup.

**Read the inputs first.** Open VBridger's debug view and move your face. Brows are near **0** when down and **1** when up. Mouth smile is near **0** when frowning and **1** when smiling.

So **angry** is when both are near 0 (brows down, frowning). Add them together and you get a score that's near 0 only when you're angry:

```
ANGRY = (brow formula) + (mouth smile formula)
SAD   = (1 - (brow formula)) + (mouth smile formula)
```

For **sad**, the brow part is flipped by subtracting it from 1, because sad brows go up.

**Snap it to 0 or 1.** With several expressions feeding the ears, in-between values make the physics shake as they fight each other. `approx(A, B, delta)` returns **1** if A is within `delta` of B, otherwise **0**:

| Example | Result | Why |
|---------|--------|-----|
| `approx(8, 10, 5)` | 1 | 8 is within 5 of 10 |
| `approx(0.5, 10, 5)` | 0 | 0.5 is not within 5 of 10 |
| `approx(0.5 - 0.3, 0, 0.4)` | 1 | 0.2 is within 0.4 of 0 (A can be a whole formula) |

Wrap each score in `approx(score, 0, 0.4)`. The final formulas, as two new VBridger outputs (range 0 to 1):

**ANGRY**

```
approx((.5+(browOuterUp_R+browOuterUp_L-browDown_L-browDown_R)/4) + ((2-((mouthFrown_L+mouthFrown_R+mouthPucker)/1)+((mouthSmile_R+mouthSmile_L+((mouthDimple_L+mouthDimple_R)/2))/1))/4), 0, 0.4)
```

**SAD**

```
approx(1 - (.5+(browOuterUp_R+browOuterUp_L-browDown_L-browDown_R)/4) + ((2-((mouthFrown_L+mouthFrown_R+mouthPucker)/1)+((mouthSmile_R+mouthSmile_L+((mouthDimple_L+mouthDimple_R)/2))/1))/4), 0, 0.4)
```

Make each face and watch the outputs flip to 1. **Tune `0.4` to your face**: lower if it fires too easily, higher if it never fires. There are many ways to build these, so experiment. More emotions (happy, surprised, disgusted) are on [Emotion Triggers](/live2d/vbridger-cat-ears/#emotion-formulas).

## 2. Tracking parameters in Cubism

Add **ANGRY** and **SAD** to your model as blank parameters, with nothing rigged on them. Match the **range and default** to the VBridger outputs (0 to 1, default 0). They only exist to feed the physics.

## 3. Ear physics

Each ear (left and right) gets three physics outputs:

| Parameter | Motion |
|-----------|--------|
| `earX1` | Twist: turning the ear inward |
| `earZ1`, `earZ2` | Up and down |

**Up and down (earZ1):** uses the usual head and body tracking inputs plus mouth movement, so the ears still move naturally all the time. Use the raw brow tracking here, not the ANGRY/SAD outputs: the smooth brow values look better for height than a hard 0/1 switch.

**Twist (earX1):** both angry and sad twist the ears inward, so combine them into one signal first:

1. Make a physics group **Cat Ear X Expression** with **ANGRY** and **SAD** as inputs.
2. Output it with a **very high scale**, so if either input is 1, the output saturates to 1.
3. Use **Cat Ear X Expression** as the input for both `earX1` groups.

Now either emotion twists the ears inward, with the physics adding the motion and settle.

## 4. Link in VTube Studio

In VTube Studio's model settings, link the VBridger **ANGRY** and **SAD** outputs to the matching tracking parameters you made in Cubism. Make the faces and the ears should react.

## Going further

- **Gradual instead of instant:** an [accumulator](/live2d/vbridger-cat-ears/#gradual-build-up-the-accumulator) makes the reaction build up over a few seconds while you hold the face.
- **More emotions:** happy, surprised and disgusted formulas, and how to stop several firing at once, are on [Emotion Triggers](/live2d/vbridger-cat-ears/).
- **Other animal parts:** the same setup works for tails, wings or antennae.
