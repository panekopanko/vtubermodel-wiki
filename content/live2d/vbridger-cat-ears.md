---
title: "VBridger Emotion Triggers"
seoTitle: "Live2D Emotion Triggers: Auto-Expression from Face"
description: "Auto-trigger Live2D expressions from your real face using VBridger approx() and if() formulas. Emotion detection, cat ears, and expression automation."
weight: 410
---
VBridger's Editor DLC lets you detect when you're making a specific face and output a clean **0 or 1** signal, which you can use to auto-trigger a Live2D expression, drive physics, or control any parameter in VTube Studio.

> **Full example:** [VBridger Cat Ears](/live2d/cat-ears/), ears that read your expression and twist like a real cat's, step by step.

This page covers how to build those detection formulas and wire them into VTS expressions or physics.

Original technique by [ButzYung](https://github.com/ButzYung).

---

## Requirements

- VBridger with the **NVIDIA Tracker beta**: right-click VBridger in Steam → Properties → Betas → `nvidia_tracker_beta`
- **VBridger Editor DLC**: for the formula editor
- VTube Studio

---

## How it works

```
Your face → ARKit blendshapes (via VBridger)
                 ↓
      VBridger formula → combined score
                 ↓
      approx() or if() → snaps to 0 or 1
                 ↓
      VTS parameter → triggers expression / drives physics
```

The key problem with driving expressions from raw tracking values is that blendshapes are continuous: your face is never *exactly* at one emotion. `approx()` and `if()` let you define a threshold and output a hard binary signal, so you get clean expression toggles instead of a blurry blend.

---

## The two approaches

### `if()`: simple threshold

Use when one or two blendshapes are enough to identify the expression:

```
if(CONDITION, 1, 0)
```

Example: tongue out trigger:

```
if(tongueOut > 0.6, 1, 0)
```

Example: surprised (brows up AND eyes wide):

```
if(browInnerUp > 0.6 && eyeWide_L + eyeWide_R > 1.0, 1, 0)
```

### `approx()`: score-based

Use when you need to combine multiple signals into a single detection score. Build a formula that produces a value close to 0 only when all the right conditions are met, then check if the result is near 0:

```
approx(SCORE_FORMULA, 0, THRESHOLD)
```

Returns **1** if the score is within `THRESHOLD` of 0, else **0**.

This approach is better for complex emotions (anger, sadness) where no single blendshape fires alone.

> **Tuning:** The threshold value (`0.4` in the examples below) is calibrated to one person's face. Test in VBridger's debug view with exaggerated expressions and adjust until it fires reliably without false positives.

---

## Emotion formulas

### ANGRY

Brows pulled down + mouth pulled down / frowning.

```
approx(
  (.5 + (browOuterUp_R + browOuterUp_L - browDown_L - browDown_R) / 4)
  + ((2 - ((mouthFrown_L + mouthFrown_R + mouthPucker) / 1)
  + ((mouthSmile_R + mouthSmile_L + ((mouthDimple_L + mouthDimple_R) / 2)) / 1)) / 4),
  0, 0.4
)
```

**How it reads:** brow position + mouth position are summed into a score. Brows down and mouth frowning pushes the score toward 0. `approx()` fires when both are near their extreme at the same time.

---

### SAD

Inner brows raised + mouth frowning / pouty.

```
approx(
  1 - (.5 + (browOuterUp_R + browOuterUp_L - browDown_L - browDown_R) / 4)
  + ((2 - ((mouthFrown_L + mouthFrown_R + mouthPucker) / 1)
  + ((mouthSmile_R + mouthSmile_L + ((mouthDimple_L + mouthDimple_R) / 2)) / 1)) / 4),
  0, 0.4
)
```

**How it reads:** same as ANGRY, but brows are inverted (`1 - brow formula`). So the score approaches 0 when brows are *up* and mouth is still down.

---

### HAPPY

Wide smile + cheek squint.

```
if(
  (mouthSmile_L + mouthSmile_R) / 2 > 0.55
  && (cheekSquint_L + cheekSquint_R) / 2 > 0.3,
  1, 0
)
```

> Cheek squint distinguishes a real smile from a wide-open mouth. Drop the cheekSquint condition if your tracking doesn't pick it up reliably.

---

### SURPRISED

Brows raised high + eyes wide + mouth open slightly.

```
if(
  browInnerUp > 0.5
  && (browOuterUp_L + browOuterUp_R) / 2 > 0.4
  && (eyeWide_L + eyeWide_R) / 2 > 0.3,
  1, 0
)
```

> `jawOpen` can be added as an extra condition if you want the mouth to be visibly open for it to fire.

---

### DISGUSTED / SCRUNCHED

Nose sneer + brows pulled in/down.

```
if(
  (noseSneer_L + noseSneer_R) / 2 > 0.4
  && (browDown_L + browDown_R) / 2 > 0.3,
  1, 0
)
```

---

## Preventing multiple triggers firing at once

If you have several emotion triggers active, multiple expressions can fire simultaneously if you make an ambiguous face. Two approaches:

**Mutual exclusion with `if()` chains:**

Evaluate the most specific expression first and only check the next if the first isn't active:

```
# Output 1 = angry, 2 = sad, 3 = happy, 0 = neutral
if(ANGRY_CONDITION, 1,
  if(SAD_CONDITION, 2,
    if(HAPPY_CONDITION, 3, 0)
  )
)
```

**Raise thresholds:**

If two expressions are triggering together, increase the `DELTA` value (for `approx()`) or raise the threshold (for `if()`) until only the intended face fires it.

**Use `approx()` binary output instead of continuous values:**

Having expressions output hard 0/1 instead of a continuous range prevents partial triggers from stacking.

---

## Wiring into VTube Studio

### As an expression toggle

In VTube Studio, expressions can be set to activate when a parameter crosses a threshold:

1. In VTube Studio → **Expressions** → select your expression
2. Under **Auto-trigger**, add the parameter (`ANGRY`, `SAD`, etc.)
3. Set the trigger threshold to `> 0.5` (since output is 0 or 1)
4. Enable the auto-trigger

Now when your formula outputs 1, VTS fires the expression automatically.

### As a physics input (e.g. cat ears)

Create the parameter in Live2D Cubism as a blank tracking parameter (range 0–1, no keyframes), then assign it as an input to your physics group. See [VBridger Cat Ears](/live2d/cat-ears/) for a full walkthrough of this specific use case.

### Linking in VTS

After creating the VBridger output parameter, go to VTube Studio → **Tracking Parameters** → find your parameter and link it to the matching custom parameter in your model.

---

## Combining ANGRY + SAD into one signal

When you want a single parameter to fire for *either* angry or sad (e.g. to drive the same physics motion), create an intermediate parameter:

```
# EMOTION_ANY: fires if ANGRY or SAD is 1
if(ANGRY > 0.5 || SAD > 0.5, 1, 0)
```

Or in a physics group, input both ANGRY and SAD with a very high scale, so that if either is 1, the combined output saturates to 1.

---

## Gradual build-up: the accumulator

The triggers above snap straight to 0 or 1. For an effect that **builds up** while you hold an expression (anger slowly rising, a blush spreading) and **fades** when you stop, use an accumulator. This technique and its formulas are by [KuronikaNoir](https://x.com/KuronikaNoir/status/2133778109044507077?s=20).

The idea:

1. A **trigger** starts the build-up.
2. While it's held, the value **accelerates** towards 1.
3. When it's released, the value **falls back**, a little faster.

Make three output parameters:

**IsFrown** (min / default / max: `0, 0, 1`), the trigger:

```
if(MouthSmile < 0.3, 1, 0)
```

**AngryROG** (min / default / max: `-1, 0, 1`), the rate of growth per update. The minimum **must be -1**, or the value can never go down.

```
if(IsFrown,
   (AngryAccumulator + 1 / (exp(3) - 1)) * (exp(3 / 180) - 1),
   (AngryAccumulator + 1 / (exp(3) - 1)) * (exp(-3 / 120) - 1))
```

**AngryAccumulator** (min / default / max: `0, 0, 1`), the value you use:

```
clamp(AngryAccumulator + AngryROG, 0, 1)
```

Then bind the parameters you want to control (an anger overlay, a vein, shaking, cat ears) to **AngryAccumulator** in VTube Studio.

**How it works:** AngryAccumulator reads its own previous value and adds AngryROG every update. Rising, each update multiplies it (plus a small offset) by `exp(3/180)`, which is exponential growth: slow at first, then faster. It reaches exactly 1 after **180 updates, about 3 seconds** at VBridger's ~60 updates per second. Falling, each update multiplies by `exp(-3/120)`, reaching exactly 0 after **120 updates, about 2 seconds**.

**Make it your own:**

- **Change the trigger.** `MouthSmile < 0.3` fires whenever you're not smiling. For real anger, use the [ANGRY](#angry) formula from this page as the trigger instead.
- **Change the timing.** Replace `180` with the rise time in seconds × 60, and `120` with the fall time × 60.
- **Rename for other effects.** The same three parameters work for any build-up: `IsBlushing`, `BlushROG`, `BlushAccumulator`.

## Building your own formula

1. **Identify which blendshapes move** for the expression you want: use VBridger's debug view and make the face while watching the values
2. **Write a raw formula** combining those values: the score should be near 0 only when the expression is active
3. **Wrap in `approx()` or `if()`** to snap to binary
4. **Test the threshold**: exaggerate the expression, check it fires; make neutral faces, check it doesn't
5. **Add to VTS** as an expression auto-trigger or physics input

---

## Blendshape reference

Useful ARKit inputs for emotion detection:

| Blendshape | What it tracks |
|---|---|
| `browDown_L` / `browDown_R` | Brow pulled down (angry, focused) |
| `browInnerUp` | Inner brow raised (sad, worried) |
| `browOuterUp_L` / `browOuterUp_R` | Outer brow raised (surprised) |
| `eyeWide_L` / `eyeWide_R` | Eyes wide open (surprised) |
| `cheekSquint_L` / `cheekSquint_R` | Cheeks raised (genuine smile) |
| `cheekPuff` | Cheeks puffed out |
| `mouthSmile_L` / `mouthSmile_R` | Corners of mouth up |
| `mouthFrown_L` / `mouthFrown_R` | Corners of mouth down |
| `mouthDimple_L` / `mouthDimple_R` | Dimples: reinforce smile |
| `mouthPucker` | Lips pursed / pout |
| `noseSneer_L` / `noseSneer_R` | Nose wrinkle (disgust) |
| `tongueOut` | Tongue visible |
| `jawOpen` | Mouth open |

---
