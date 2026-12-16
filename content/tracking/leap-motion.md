---
title: "Leap Motion / Ultraleap"
description: "Leap Motion (now Ultraleap) is an infrared hand tracking sensor that sits on your desk or mounts to a VR headset and tracks your hands and fingers in real…"
weight: 530
---
Leap Motion (now Ultraleap) is an infrared hand tracking sensor that sits on your desk or mounts to a VR headset and tracks your hands and fingers in real time: no gloves, no markers.

- **Cost:** ~$70–90 (Leap Motion Controller 2)
- **Platform:** Windows, macOS
- **Official site:** [ultraleap.com](https://www.ultraleap.com/)

---

## What it tracks

- Full hand skeleton: all 5 fingers, all joints
- Both hands simultaneously
- Hand position and rotation in 3D space
- Finger bend, spread, and curl per joint
- Pinch and grab gestures

It does **not** track the rest of your arm: only from roughly the wrist forward. For full arm tracking you still need body trackers or VR controllers.

---

## Use cases for VTubers

### Hand poses and gestures in Warudo

Warudo supports Leap Motion as a hand tracking source. With a compatible 3D model that has finger bones, Leap Motion drives your avatar's hands directly from your real hands.

- Pointing gestures, peace signs, waving: tracked live
- Can be layered on top of body tracking (SlimeVR for the body, Leap Motion for the hands)
- More expressive than controller-based hand poses

### Sign language / ASL content

For creators who sign, Leap Motion gives accurate per-finger tracking that controller or IMU body tracking can't replicate.

### Finger-bone VRM models

Requires your VRM to have finger bones weighted and set up. Most VRoid models include them. Custom 3D models need explicit finger bone setup.

---

## Setup for Warudo

1. Install [Ultraleap Gemini tracking software](https://developer.leapmotion.com/) (free)
2. Plug in the Leap Motion Controller, place it on desk facing upward or mount on HMD
3. In Warudo → Assets → Hand Tracking Source → select **Leap Motion**
4. Map to your character's hand tracking slots

---

## Placement

**Desk mount (looking up):** Best for seated streams. Hands rest naturally above it. Limited to a roughly 60cm height range.

**HMD mount (looking forward):** Better range of motion, tracks hands in front of your body. Requires a VR headset or a dedicated HMD mount bracket.

---

## Limitations

- Wrist-forward only: no elbow or shoulder data
- Loses tracking when hands go behind back or far to the sides
- Struggles with fast movement or overlapping fingers
- Not supported in 2D VTubing apps (VTube Studio, NizimaLIVE): 3D only

---
