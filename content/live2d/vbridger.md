---
title: "VBridger"
seoTitle: "VBridger: iPhone ARKit to VTube Studio"
description: "VBridger guide: connect iPhone ARKit face tracking to VTube Studio for Live2D models. Setup, calibration, input curves, and troubleshooting."
weight: 480
---
VBridger (Steam) is middleware that takes ARKit face tracking data from a phone app and maps it to Live2D parameters in VTube Studio. It's the standard tool for using PerfectSync rigs with full 52-blendshape tracking.

## What it does

```
iPhone (ARKit) → tracking app → VBridger → VTube Studio → Live2D model
```

Without VBridger, VTube Studio receives a limited subset of ARKit data. VBridger processes the raw 52 blendshape values, applies curves/calibration, and sends precisely mapped parameter values to VTS via WebSocket.

---

## Setup

### What you need
- iPhone with Face ID (A12 chip or newer): for full ARKit
- One of these tracking apps on the phone:
  - **iFacialMocap** ($5.99): most common, reliable
  - **FaceMotion3D** ($14.99): more config options
  - **Meowface** (free, Android): ARCore, slightly less accurate
- **VBridger** on PC (Steam)
- **VTube Studio** (free, Steam or iOS)

### Steps

1. Install VBridger on PC
2. Install tracking app on phone
3. Connect phone and PC to **same WiFi network**
4. Open VBridger → allow through Windows Defender firewall (public network)
5. Find phone's local IP (Settings → WiFi → your network)
6. Select your tracking app from the dropdown in VBridger
7. Enter phone IP → Connect
8. Open VTube Studio → enable VBridger plugin connection
9. Load your model, verify params are moving

---

## Input Sources

| Source | Platform | Quality |
|--------|----------|---------|
| iFacialMocap | iOS | Excellent |
| FaceMotion3D | iOS | Excellent |
| VTubeStudio (iOS) | iOS | Good |
| Meowface | Android | Good |
| MediaPipe (webcam) | PC | Basic |
| NVIDIA RTX | PC | Basic |

---

## Output Targets

| Target | Protocol | Use case |
|--------|----------|---------|
| VTube Studio | WebSocket API | Live2D streaming |
| VMC Protocol | OSC/UDP | 3D avatar apps (Warudo, VSeeFace, etc.) |

---

## Parameter Mapping

VBridger converts ARKit blendshape names → VTube Studio parameter names. For a PerfectSync model, the names should match 1:1 if the model uses standard ARKit naming.

### Common mapped params

| VBridger Output | VTS/Live2D Param | ARKit Source |
|----------------|-----------------|-------------|
| `MouthOpen` | `ParamMouthOpenY` | `jawOpen` |
| `MouthSmile` | `ParamMouthForm` | `mouthSmileLeft/Right` |
| `EyeOpenLeft` | `ParamEyeLOpen` | `eyeBlinkLeft` (inverted) |
| `EyeOpenRight` | `ParamEyeROpen` | `eyeBlinkRight` (inverted) |
| `BrowLeftY` | `ParamBrowLY` | `browOuterUpLeft` |
| `CheekPuff` | `ParamCheekPuff` | `cheekPuff` |
| `TongueOut` | `ParamTongueOut` | `tongueOut` |

For full PerfectSync, all 52 blendshapes pass through as individual outputs.

---

## Input Curves (Calibration)

VBridger lets you adjust how raw ARKit values (0.0–1.0) map to output values. Use this to:

- **Boost weak signals**: if your cheek puff barely registers, increase the curve
- **Reduce overshooting**: if a small smile fires at max value, pull the curve down
- **Set dead zones**: ignore small values below a threshold (reduces noise)
- **Invert**: ARKit blink is 1=closed, but Live2D eye open is 1=open, so inversion is needed

Calibrate in neutral expression first, then test extremes.

---

## Editor DLC

Optional paid DLC adds:
- Custom output creation (route one ARKit input to multiple params)
- Advanced curve editor
- Phoneme builder (construct viseme shapes from blendshape combos)
- Useful if you're rigging non-standard or complex PerfectSync models

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| No connection | Check same WiFi network, check firewall |
| Params not moving in VTS | Check VBridger plugin is enabled in VTS settings |
| Jittery tracking | Increase smoothing in VBridger, improve lighting |
| Mouth overshoots | Adjust input curves, lower max multiplier |
| Tongue not working | Confirm model has `ParamTongueOut`, check param name matches |
| Eye blink inverted | Add invert to the eye blink curve mapping |
