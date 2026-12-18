---
title: "PerfectSync"
seoTitle: "PerfectSync Live2D: Full ARKit Face Tracking Setup"
description: "PerfectSync Live2D rigging guide: full 52-blendshape ARKit setup, parameter list, layer structure, visemes, and tracking configuration."
weight: 390
---
PerfectSync is a rigging standard where a Live2D model implements all 52 ARKit blendshapes as individual parameters. A model rigged for PerfectSync uses every muscle-level input from ARKit: giving the most expressive, accurate face tracking possible.

What each shape should look like: the [ARKit 52 Blendshapes](/live2d/arkit/) table here, and the reference videos on [miniface.org](https://miniface.org/).

## Standard vs PerfectSync

| | Standard Rig | PerfectSync Rig |
|--|--------------|-----------------|
| Mouth control | MOUTH OPEN Y + MOUTH FORM | 23 individual mouth blendshapes |
| Eye control | EYE OPEN + EYE SMILE | Blink, squint, wide: independent L/R |
| Brow control | BROW Y + BROW FORM | Inner up, outer up, down: independent L/R |
| Cheek/tongue | Often missing | Cheek puff, cheek squint, tongue out |
| Lipsync quality | Rough open/close | Phoneme-accurate shapes |
| Webcam compatible | Yes | Yes (most params unused without ARKit) |
| Requires ARKit | No | For full use, yes |

---

## Parameter List

A PerfectSync model typically has these params in addition to standard ones:

```
ParamEyeBlinkLeft          ParamEyeBlinkRight
ParamEyeSquintLeft         ParamEyeSquintRight
ParamEyeWideLeft           ParamEyeWideRight

ParamBrowDownLeft          ParamBrowDownRight
ParamBrowInnerUp
ParamBrowOuterUpLeft       ParamBrowOuterUpRight

ParamJawOpen
ParamJawLeft               ParamJawRight
ParamJawForward

ParamMouthClose
ParamMouthFunnel
ParamMouthPucker
ParamMouthLeft             ParamMouthRight
ParamMouthSmileLeft        ParamMouthSmileRight
ParamMouthFrownLeft        ParamMouthFrownRight
ParamMouthDimpleLeft       ParamMouthDimpleRight
ParamMouthStretchLeft      ParamMouthStretchRight
ParamMouthRollLower        ParamMouthRollUpper
ParamMouthShrugLower       ParamMouthShrugUpper
ParamMouthPressLeft        ParamMouthPressRight
ParamMouthLowerDownLeft    ParamMouthLowerDownRight
ParamMouthUpperUpLeft      ParamMouthUpperUpRight

ParamCheekPuff
ParamCheekSquintLeft       ParamCheekSquintRight
ParamNoseSneerLeft         ParamNoseSneerRight

ParamTongueOut
```

---

## Rigging Considerations

### PSD/PSB layer structure

Plan these as independent layers before importing into Cubism:

```
Mouth group
  ├── Upper lip left
  ├── Upper lip right
  ├── Lower lip left
  ├── Lower lip right
  ├── Lip corner left
  ├── Lip corner right
  ├── Upper teeth
  ├── Lower teeth
  ├── Tongue
  └── Mouth interior
```

Avoid merging lip parts. Every blendshape that moves part of the mouth needs its own deformer.

### Keyform strategy

Each parameter is 0.0–1.0. For most mouth shapes, keyform 0 = neutral, keyform 1 = full shape. Avoid making two opposing shapes on the same parameter: use separate params for left vs right, up vs down.

Some overlap is intentional:
- `jawOpen` + `mouthClose` can coexist (open jaw but lips together = "M/P/B" sounds)
- `mouthSmile` + `mouthOpen` combine for laughing shapes
- `eyeSquint` + `cheekSquint` fire together naturally on real smiles

### Blend priority

When multiple params activate simultaneously, order of blending matters in Cubism. Generally:
1. Base shape (open/close)
2. Asymmetric modifiers (left/right)
3. Expression overlays (smile, frown)

---

## Lipsync Visemes via PerfectSync

| Phoneme | Primary params |
|---------|---------------|
| **A** (ah) | `jawOpen`, `mouthLowerDownLeft/Right` |
| **I** (ee) | `mouthSmileLeft/Right`, `mouthStretchLeft/Right` |
| **U** (oo) | `mouthFunnel`, `mouthPucker` |
| **E** (eh) | `mouthSmile` partial + `jawOpen` small |
| **O** (oh) | `mouthFunnel` + `jawOpen` moderate |
| **M/P/B** | `jawOpen` + `mouthClose` |
| **F/V** | `mouthLowerDownLeft/Right` slight |
| **CH/SH** | partial `jawOpen` + `mouthStretch` |

---

## Testing Without ARKit

During rigging, drive params manually via sliders in Cubism Editor. When ready to test live, use VBridger to map phone tracking → these params. Webcam won't reach cheek/tongue params but you can verify the base mouth shapes work.
