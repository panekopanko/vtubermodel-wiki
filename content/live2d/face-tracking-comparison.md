---
title: "Face Tracking Comparison"
seoTitle: "VTuber Face Tracking Comparison: Webcam vs iPhone vs Android"
description: "Full comparison of VTuber face tracking options: webcam, iPhone ARKit, Android, NizimaLIVE, VBridger. Capability matrix and accuracy breakdown."
weight: 470
---
## Method Overview

| Method | Hardware | App | Cost | Blendshapes | FPS |
|--------|----------|-----|------|-------------|-----|
| **Webcam: MediaPipe** | Any webcam | VTube Studio (built-in) | Free | ~12 core | 30+ |
| **Webcam: NVIDIA** | RTX GPU | VTube Studio (built-in) | Free | ~12 core | 30+ |
| **Webcam: NizimaLIVE** | Any webcam | NizimaLIVE (built-in) | Free / ¥550/mo | Good range | 30+ |
| **Android: ARCore** | ARCore phone | Meowface | Free | Up to 52 | 30 |
| **iPhone: Standard** | Any Face ID iPhone | VTube Studio iOS | Free | Up to 52 | 60 |
| **iPhone: VBridger** | Face ID iPhone (A12+) | iFacialMocap / FaceMotion3D + VBridger | iFacialMocap $5.99 + VBridger (Steam) | Full 52 ARKit | 60 |
| **iPhone: NizimaLIVE** | iPhone X+ | nizima LIVE TRACKER (free) + NizimaLIVE | Free / ¥550/mo | Full 52 ARKit | 60 |

---

## Parameter Capability Matrix

| Parameter | Webcam (MediaPipe) | Webcam (NVIDIA) | Android | iPhone Standard | iPhone + VBridger |
|-----------|:-----------------:|:---------------:|:-------:|:---------------:|:-----------------:|
| Eye blink L/R | ✓ | ✓ | ✓ | ✓ | ✓ |
| Eye gaze X/Y | ✓ | ✓ | ✓ | ✓ | ✓ |
| Brow up/down | ✓ | ✓ | ✓ | ✓ | ✓ |
| Brow inner up | ✗ | ✗ | ✓ | ✓ | ✓ |
| Eye squint | ✗ | ✗ | ✓ | ✓ | ✓ |
| Eye wide | ✗ | ✗ | ✓ | ✓ | ✓ |
| Jaw open | ✓ | ✓ | ✓ | ✓ | ✓ |
| Jaw left/right | ✗ | ✗ | ✓ | ✓ | ✓ |
| Jaw forward | ✗ | ✗ | ~ | ✓ | ✓ |
| Mouth open Y | ✓ | ✓ | ✓ | ✓ | ✓ |
| Mouth form (smile/frown) | ✓ | ✓ | ✓ | ✓ | ✓ |
| Mouth pucker | ✗ | ✗ | ✓ | ✓ | ✓ |
| Mouth funnel | ✗ | ✗ | ✓ | ✓ | ✓ |
| Mouth widen | ✗ | ✗ | ~ | ✓ | ✓ |
| Mouth press L/R | ✗ | ✗ | ✓ | ✓ | ✓ |
| Lip roll upper/lower | ✗ | ✗ | ✓ | ✓ | ✓ |
| Lip shrug upper/lower | ✗ | ✗ | ~ | ✓ | ✓ |
| Mouth dimple L/R | ✗ | ✗ | ~ | ✓ | ✓ |
| Cheek puff | ✗ | ✗ | ✓ | ✓ | ✓ |
| Cheek squint L/R | ✗ | ✗ | ✓ | ✓ | ✓ |
| Nose sneer L/R | ✗ | ✗ | ~ | ✓ | ✓ |
| Tongue out | ✗ | ✗ | ~ | ✓ | ✓ |
| Head rotation X/Y/Z | ✓ | ✓ | ✓ | ✓ | ✓ |
| Head position X/Y/Z | ✓ | ✓ | ✓ | ✓ | ✓ |

✓ = Full support · ~ = Limited/inconsistent · ✗ = Not supported

---

## Summary

- **Webcam** covers blink, gaze, brows, jaw, mouth open/form and head movement. Well tuned, it's enough for most streams. You lose tongue, cheek puff and some subtle mouth shapes.
- **Android + Meowface** gets much of the 52-shape set, but accuracy depends on the phone and lighting.
- **iPhone (VTube Studio iOS)** gives clean 60 fps ARKit tracking, but only a subset is routed to VTS by default.
- **iPhone + VBridger** maps all 52 ARKit shapes to your rig. Worth it if the rig is built for PerfectSync and you perform expressively.
- **iPhone + NizimaLIVE** reaches the same quality in the official Live2D app with no plugin chain, on Windows and macOS.

---

## Middleware & scripting tools

These don't do tracking themselves: they sit on top of your tracking source and let you manipulate parameters.

| Tool | What it adds | Cost |
|------|-------------|------|
| [VBridger](/live2d/vbridger/) | iPhone ARKit → VTube Studio bridge, curve calibration, VMC output | Paid |
| [VBridger Editor DLC](/live2d/vbridger-scripting/) | Custom parameter formulas (single-line expression language) | Paid DLC |
| [Vitamins](/live2d/vitamins/) | Custom parameter scripting for VTube Studio (JavaScript) | Free |
