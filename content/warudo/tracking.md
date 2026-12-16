---
title: "Face & Body Tracking in Warudo"
description: "Warudo supports multiple face tracking inputs natively."
weight: 790
---
## Face tracking sources

Warudo supports multiple face tracking inputs natively.

| Source | How to use | Quality |
|--------|-----------|---------|
| **iFacialMocap** | iPhone app → Warudo direct | Excellent (ARKit 52) |
| **MediaPipe** | Webcam → built-in | Basic |
| **VMC Protocol** | Any VMC sender | Depends on sender |

### iFacialMocap setup

1. Install iFacialMocap on iPhone ($5.99)
2. Open app, it shows your phone's IP address
3. In Warudo: Assets → Add Asset → **iFacialMocap Receiver**
4. Enter phone IP → Connect
5. Assign to character: Character → **Face Tracking** → select receiver

### MediaPipe (webcam) setup

1. Assets → Add Asset → **MediaPipe Tracker**
2. Select webcam from dropdown
3. Assign to character

## Body tracking sources

| Source | Tracks | Setup |
|--------|--------|-------|
| **SlimeVR** | Hips, legs, feet | SlimeVR server → VMC output |
| **HaritoraX** | Hips, legs, feet | HaritoraX software → VMC |
| **Mocopi** | Full body | Mocopi app → VMC |
| **SteamVR** | Full body (with Vive Trackers) | SteamVR → VMC bridge |
| **VMC Protocol** | Any | Any VMC sender |

### VMC Protocol setup (generic)

1. Assets → Add Asset → **VMC Receiver**
2. Set port to match your sender (default: 39539)
3. Assign to character: Character → **Body Tracking** → select VMC receiver

## Calibration

After connecting tracking:

1. Stand in T-pose (arms out, feet together) for body tracking calibration
2. Click **Calibrate** in the tracker properties
3. For face tracking: sit in neutral expression, click **Reset Calibration**

Recalibrate whenever you significantly change your seating position or lighting.

## Blendshape mapping

If using a custom 3D model with non-standard blendshape names, you may need to manually map tracking outputs to blendshape names:

Character → **BlendShape Mapping** → assign tracking parameters to your model's shape names.

For VRM models with standard ARKit names, this is automatic.

## Physics and tracking interaction

Warudo's physics system reacts to tracking data: when your head moves, hair and accessories follow. Tune physics per-bone:

Character → **Spring Bones** → adjust stiffness, drag, and gravity per bone group.
