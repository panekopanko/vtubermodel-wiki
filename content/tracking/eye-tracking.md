---
title: "Eye Tracking"
description: "Eye tracking hardware detects exactly where your eyes are pointed: not just a rough estimate from face tracking, but precise gaze direction per eye. For…"
weight: 520
---
Eye tracking hardware detects exactly where your eyes are pointed, not just a rough estimate from face tracking, but precise gaze direction per eye. For VTubers this enables realistic eye movement, automatic blinking, and VRChat expression triggers.

---

## How it differs from face tracking gaze

Standard face tracking (webcam, ARKit) estimates gaze from eye position and head rotation: it's approximate. Dedicated eye trackers use infrared sensors pointed at your eyes and are accurate to fractions of a degree.

| | Face tracking gaze | Dedicated eye tracker |
|---|---|---|
| Method | Estimated from iris position | IR sensors on the eye |
| Accuracy | Rough | High |
| Blink detection | Yes | Yes (more reliable) |
| Pupil dilation | No | Some devices |
| Per-eye independence | Limited | Full |
| Hardware needed | Webcam or phone | Eye tracker device |

---

## Hardware options

### Tobii Eye Tracker 5

The most common consumer option for PC VTubers.

- **Cost:** ~$200
- **Platform:** Windows
- **Official site:** [tobii.com](https://gaming.tobii.com/product/tobii-eye-tracker-5/)
- Sits below your monitor on a bar, looks up at your eyes
- Widely supported: works with VRChat, some Warudo integrations
- Primary use case is game eye tracking / Windows Precision eyetracking; VTuber support depends on the app

### Vive Pro Eye / Focus 3 (built-in)

HTC Vive headsets with built-in eye tracking: used primarily in VRChat for avatar eye control and expression triggers.

### VIVE Facial Tracker

Add-on for VIVE headsets that tracks the lower face and lip shape in VR. Pairs with eye tracking for full face expression in VRChat.

### DIY / OpenIris

[OpenIris](https://github.com/EyeTrackVR/EyeTrackVR) is an open-source eye tracker based on small IR cameras mounted in a headset. Significantly cheaper than commercial options (~$30–60 in parts), requires some DIY assembly. Primarily used for VRChat via VRCFT.

---

## Use cases for VTubers

### Realistic avatar eye movement (3D)

Instead of your avatar's eyes snapping to look left/right based on head rotation, they follow your actual gaze, including natural micro-movements, saccades, and blinks.

Works in:
- **VRChat** (Tobii, built-in HMD trackers, OpenIris via VRCFT)
- **Warudo** (limited: check current integration status)

### Expression triggers in VRChat (VRCFT)

[VRCFT](/live2d/vrcft-unified-expressions/) can receive eye tracking data and route it into avatar expression parameters. Combined with a well-set-up avatar, this enables:
- Auto-smiling when you squint
- Pupil dilation expressions
- Wink detection (wink one eye → trigger)

### Accessibility

Eye tracking can replace mouse input for users with limited hand mobility, not directly VTubing related, but worth knowing.

---

## 2D support

Eye tracking has **limited use in 2D** (VTube Studio, NizimaLIVE). These apps use face tracking gaze which is sufficient for most Live2D rigs: adding a dedicated eye tracker on top doesn't have an established integration path.

If precise eye control matters for your 2D model, focus on iPhone ARKit tracking quality rather than an eye tracker.

---

## VRCFT and eye tracking

[VRCFT (VRCFaceTracking)](/live2d/vrcft-unified-expressions/) is the standard middleware for routing eye and face tracking data into VRChat avatars. It supports:

- Tobii Eye Tracker 5
- Vive Pro Eye
- OpenIris / EyeTrackVR
- Pimax Crystal (built-in)
- Quest Pro (built-in)

VRCFT normalises all these into the Unified Expressions standard, so avatar makers can build one expression setup that works across all tracker hardware.

---

## Getting started

For most VTubers eye tracking is optional: face tracking gaze is good enough for Live2D, and for 3D the difference is visible mainly in close-up content or VRChat social situations.

If you're primarily doing 3D + VRChat: **Tobii Eye Tracker 5** is the easiest entry. If you're building a VR-focused setup: check if your headset has built-in eye tracking (Quest Pro, Vive Pro Eye, Pimax Crystal all do).

---
