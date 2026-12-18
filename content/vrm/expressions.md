---
title: "VRM Expressions"
description: "Expressions are named facial states that combine blendshape weights, material colour changes, and texture transforms. They're what face tracking apps…"
weight: 670
---
Expressions are named facial states that combine blendshape weights, material colour changes, and texture transforms. They're what face tracking apps trigger when your character smiles, blinks, or speaks.

---

## How expressions work

An expression is a named preset that sets one or more of:
- **MorphTargetBinds**: blendshape weights on one or more meshes
- **MaterialColorBinds**: changes a material property (base colour, shade colour, emission, etc.)
- **TextureTransformBinds**: UV offset or scale on a texture (for scrolling effects)

Multiple binds can fire at once: a single `happy` expression can move multiple blendshapes across multiple meshes and shift a material colour simultaneously.

---

## Preset expression names

### VRM 1.0

| Category | Names |
|----------|-------|
| Emotion | `happy`, `angry`, `sad`, `relaxed`, `surprised` |
| Neutral | `neutral` |
| Lipsync | `aa`, `ih`, `ou`, `ee`, `oh` |
| Blink | `blink`, `blinkLeft`, `blinkRight` |
| Gaze | `lookUp`, `lookDown`, `lookLeft`, `lookRight` |

### VRM 0.x

| Category | Names |
|----------|-------|
| Emotion | `Joy`, `Angry`, `Sorrow`, `Fun` |
| Neutral | `Neutral` |
| Lipsync | `A`, `I`, `U`, `E`, `O` |
| Blink | `Blink`, `Blink_L`, `Blink_R` |
| Gaze | `LookUp`, `LookDown`, `LookLeft`, `LookRight` |

Custom expressions (beyond presets) can be added with any name. Apps that don't recognise the name ignore them, but they can be triggered manually or via scripting in Warudo.

---

## isBinary

`isBinary: true` makes the expression snap. It's either fully on (1.0) or fully off (0.0), with no blending between. Use for blink (a partial blink looks wrong) and any expression that should be a clean toggle.

Leave `isBinary: false` for emotions. Tracking apps blend these continuously (0.0 to 1.0 as the face moves).

---

## Override flags (VRM 1.0)

Override flags prevent procedural animation from fighting expression animation:

| Flag | Options | Effect |
|------|---------|--------|
| `overrideMouth` | `none` / `block` / `blend` | Suppress lipsync visemes while this expression is active |
| `overrideBlink` | `none` / `block` / `blend` | Suppress auto-blink while this expression is active |
| `overrideLookAt` | `none` / `block` / `blend` | Suppress gaze tracking while this expression is active |

`block` = hard cutoff: lipsync fully stops. `blend` = weighted mix: lipsync still runs but is partially suppressed.

Common usage: `angry` with `overrideMouth: block` prevents the mouth from lipsync-moving while the angry face is held. `surprised` with `overrideBlink: block` keeps the eyes wide.

---

## Lipsync visemes

Lipsync expressions are driven by audio analysis or phoneme detection in the streaming app. The five standard vowel shapes are the minimum:

| Shape | Mouth position |
|-------|---------------|
| `aa` | Wide open: "ah" |
| `ih` | Narrow horizontal: "ee" |
| `ou` | Rounded: "oo" |
| `ee` | Similar to ih but more spread |
| `oh` | Medium open round: "oh" |

Apps blend between these shapes in real time based on detected speech phonemes. The shapes don't need to be extreme: subtle movement often looks better than wide-open shapes.

For ARKit/VBridger setups, the full 52-blendshape set replaces these five shapes with individual jaw, lip, cheek, and tongue shapes. Sculpt them from the multi-angle reference videos on [miniface.org](https://miniface.org/).

---

## Blink

`blink` closes both eyes simultaneously. `blinkLeft` / `blinkRight` close individual eyes for wink expressions.

`isBinary: true` should be set on all blink expressions.

App-driven auto-blink (random blink intervals) uses the `blink` preset. Manual wink expressions triggered by face tracking use `blinkLeft` / `blinkRight`.

---

## Gaze

`lookUp`, `lookDown`, `lookLeft`, `lookRight` control where the character is looking.

**Blendshape-based gaze:** The look shapes move the iris in the texture (2D-style). Good for flat/stylised eyes.

**Bone-based gaze:** The `leftEye` / `rightEye` humanoid bones rotate to follow the look direction. More realistic for 3D-style eyes.

Both can be used together: bone rotation for the eyeball, blendshape for pupil dilation or iris texture shift.

---

## Material colour binds

An expression can change a material property as part of its state. Common uses:

| Use | Bind |
|-----|------|
| Blush appears when embarrassed | Increase emission on blush material |
| Eyes shift to glowing on a power-up expression | Change base colour on iris material |
| Outline turns red when angry | Change outline colour on face material |

Material colour binds are often overlooked but they're powerful: they let expressions trigger visual effects that have no mesh shape equivalent.

---

## Custom expressions in Warudo

Warudo exposes all VRM expressions (preset and custom) in its expression system. Custom expressions can be:
- Triggered via hotkeys
- Mapped to face tracking inputs
- Scripted in blueprints
- Combined with Warudo's own prop/effect toggling

A custom expression called `tearful` won't be recognised by generic apps, but in Warudo, it can be triggered exactly like a preset.
