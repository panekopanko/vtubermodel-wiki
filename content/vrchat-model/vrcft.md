---
title: "VRCFaceTracking (VRCFT)"
description: "VRCFaceTracking is the software layer that connects face tracking hardware to VRChat. VRChat has no native face tracking: VRCFT bridges your hardware…"
weight: 750
---
VRCFaceTracking is the software layer that connects face tracking hardware to VRChat. VRChat has no native face tracking: VRCFT bridges your hardware (headset eye tracking, facial tracker, webcam, phone) to your avatar via OSC.

Links: [VRCFT Getting Started](https://docs.vrcft.io/docs/intro/getting-started) · [VRCFT on Steam](https://store.steampowered.com/app/1279570/VRCFaceTracking/)

---

## How it works

```
Hardware → VRCFT module → OSC → VRChat → Avatar parameters → Animator → Blendshapes
```

1. VRCFT reads data from your face tracking hardware via a **module**
2. The module translates raw data into the Unified Expressions parameter set
3. VRCFT sends those values to VRChat via **OSC** (Open Sound Control: a local network protocol)
4. VRChat writes the values to your avatar's parameters
5. Your avatar's Animator reads those parameters and drives blendshapes

---

## Setup

### 1. Install VRCFT

Download and install from Steam. VRCFT runs as a background app while VRChat is open.

### 2. Install your hardware module

VRCFT uses a **Module Registry**: an in-app store of hardware-specific modules. Each module handles the communication with one type of hardware.

Open VRCFT → Module Registry → find your hardware → Install.

Common modules:
- **Quest Pro**: Meta's built-in eye + face tracking
- **Vive Facial Tracker**: SRanipal module
- **EyeTrackVR**: open source DIY eye tracker
- **Project Babble**: open source DIY lower face tracker
- **MeowFace**: Android phone as a face tracker
- **iPhone / iPad**: ARKit face tracking via companion app

### 3. Enable OSC in VRChat

In VRChat: **Settings → OSC → Enable OSC**

Without this, VRCFT cannot send data to VRChat.

### 4. Use a VRCFT-compatible avatar

Your avatar needs parameters named exactly to the Unified Expressions spec (see below) and an Animator that reads them and drives blendshapes.

Test with public VRCFT demo avatars first before setting up your own.

---

## Supported hardware

### VR headsets with built-in tracking

| Device | Eye tracking | Face tracking |
|--------|-------------|--------------|
| Meta Quest Pro | Yes | Yes |
| HTC Vive Pro Eye | Yes | No |
| HTC Focus 3 / XR Elite | Yes | Yes (with add-on) |
| Varjo Aero / XR-3 | Yes | No |
| Pico 4 Pro / Enterprise | Yes | Yes |
| Pimax Crystal | Yes | No |
| PlayStation VR2 | Yes | No |

### Add-on trackers

| Device | Tracks |
|--------|--------|
| Vive Facial Tracker | Lower face (lip, jaw, cheeks) |
| EyeTrackVR | Eye tracking (open source, DIY) |
| Project Babble | Lower face (open source, DIY) |

### Desktop / non-VR

| Option | Method |
|--------|--------|
| Webcam | Basic tracking via webcam-based module |
| iPhone / iPad | ARKit 52-blendshape face tracking |
| Android + MeowFace | MediaPipe-based face tracking |

---

## Unified Expressions

VRCFT sends the **Unified Expressions** standard: named float parameters any compliant avatar can receive, whatever the hardware. Every shape, its ARKit equivalent and rigging notes are on [VRCFT Unified Expressions](/live2d/vrcft-unified-expressions/). Official list: [docs.vrcft.io](https://docs.vrcft.io/docs/tutorial-avatars/tutorial-avatars-extras/unified-blendshapes).

## Setting up your avatar for VRCFT

### Blendshapes

Your avatar needs blendshapes (shape keys) named to match Unified Expressions parameters, or an Animator that maps the parameters to whatever your blendshapes are called.

If you're building from scratch in Blender: name your shape keys to match the parameter list exactly. This is the same shape key set used for ARKit on Live2D: the naming convention is shared.

### Animator setup

In the FX Animator layer:

1. Create Float parameters matching the Unified Expressions names you want to support
2. Use **Blend Trees** to map Float values to blendshape weights:
   - Create a 1D Blend Tree driven by `JawOpen`
   - Add motions: `JawClosed` (weight 0) and `JawOpen` (weight 1)
   - Each motion is an Animation clip with the relevant blendshape keyed

For complex setups with many parameters, use community-provided VRCFT Avatar Templates: these provide a pre-built Animator setup that you connect your blendshapes to.

See [VRCFT Avatar Setup Docs](https://docs.vrcft.io/docs/tutorial-avatars/tutorial-avatars-extras/unified-blendshapes).

### OSC parameter format

VRCFT sends parameters as: `/avatar/parameters/ParameterName`

Your avatar parameters in the VRCAvatarDescriptor must match this name exactly. Float values are sent as 0.0–1.0.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| No tracking in VRChat | Check OSC is enabled in VRChat settings |
| Parameters not changing | Open VRChat OSC debug (Action Menu → Options → OSC) and verify values are arriving |
| Wrong tracking values | Check module is installed and hardware is recognised in VRCFT |
| Avatar parameters not responding | Verify parameter names match exactly (case-sensitive) |
| Tracking delay | Normal for some hardware: VRCFT smoothing settings can reduce jitter |
