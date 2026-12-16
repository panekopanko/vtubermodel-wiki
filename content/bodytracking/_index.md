---
title: "Body Tracking"
description: "Full-body tracking lets your 3D avatar move with your whole body, hips, legs, arms, and feet, not just your face. This section covers IMU tracker setup,…"
weight: 9000
---
Full-body tracking moves your 3D avatar's hips, legs, arms and feet, not just the face.

## What you need

- **Trackers** that measure each body segment's rotation
- **Tracking software** that turns that into a pose ([SlimeVR](/bodytracking/slimevr/), [XR Animator](/bodytracking/xranimator/))
- **VMC output** to send the pose to Warudo or VSeeFace
- **A VRM or FBX model**

## Trackers

| Tracker | Type | Approx. cost | Notes |
|---------|------|-------------|-------|
| SlimeVR Butterfly | IMU, dongle | ~$279 (6) | Open source, best value |
| SlimeVR v1.2 | IMU, WiFi | ~$219 (5) | |
| Smol Slimes DIY | IMU, DIY | Varies ([calculator](https://docs.slimevr.dev/smol-slimes/hardware/smol-diy-set-cost-calculator.html)) | |
| HaritoraX 2 | IMU | ~$299 | Easy setup |
| Sony Mocopi | IMU, Bluetooth | ~$450 | Compact |
| Vive Trackers | Optical | ~$390 + ~$400 base stations | Most accurate |
| Rokoko Smartsuit | IMU suit | $1000+ | Professional |

## Quick setup

1. Connect the trackers to the SlimeVR server (or similar).
2. Point VMC output at Warudo's port.
3. In Warudo, add a VMC Receiver and assign it to your character.
4. Calibrate in a T-pose.

Full steps: [SlimeVR](/bodytracking/slimevr/) and [Tracking in Warudo](/warudo/tracking/).
