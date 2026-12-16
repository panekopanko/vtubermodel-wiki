---
title: "XR Animator"
description: "XR Animator (GitHub: SystemAnimatorOnline) is a free, AI-powered motion capture app that tracks your full body from a single webcam and maps the motion…"
weight: 550
---
[XR Animator](https://github.com/ButzYung/SystemAnimatorOnline) (GitHub: SystemAnimatorOnline) is a free, AI-powered motion capture app that tracks your full body from a single webcam and maps the motion onto a VRM or MMD avatar in real time.

It runs in-browser (no install needed) and has a downloadable desktop app for Windows, macOS, and Linux.

- **Cost:** Free
- **License:** CC BY-NC-SA 4.0 (non-commercial use, credit required)
- **Download / web app:** [github.com/ButzYung/SystemAnimatorOnline](https://github.com/ButzYung/SystemAnimatorOnline)
- **Support the dev:** Ko-fi / PayPal (links on the GitHub page)

---

## What it does

```
Single webcam
      ↓
 XR Animator
(MediaPipe + TensorFlow.js - AI pose estimation)
      ↓
 VMC Protocol output
      ↓
Warudo / VSeeFace / VTube Studio
```

XR Animator uses MediaPipe and TensorFlow.js to estimate your 3D pose entirely from webcam video: no trackers, no IMU hardware, no special setup. The result is sent via VMC Protocol to your streaming app.

---

## Features

- Full-body pose tracking from a single webcam
- Facial animation: 52 ARKit blendshapes
- VRM and MMD model support
- Motion recording and export (VMD, BVH, glTF)
- VMC Protocol output: animates avatars in Warudo, VSeeFace, VTube Studio, etc.
- Scene customisation: 3D backgrounds and objects
- Augmented Reality mode (Android Chrome)

---

## Platform support

| Version | Platforms |
|---------|-----------|
| **Web app** | All browsers, desktop + mobile: no install |
| **Desktop app** | Windows, macOS, Linux (Electron) |

The web version is the easiest starting point: open the page and it works. The desktop version may give better performance on lower-end hardware.

---

## System requirements

XR Animator is not hardware-intensive compared to IMU-based setups. A GTX 1650 or equivalent achieves 20+ fps body tracking with 60 fps 3D rendering. Webcam quality and lighting matter more than GPU power.

---

## Setup

### Basic: web version

1. Open the [XR Animator web app](https://github.com/ButzYung/SystemAnimatorOnline) (link to live version is on the GitHub README)
2. Load your VRM file: drag and drop or use the file picker
3. Allow camera access when prompted
4. Your avatar should start mirroring your movements

### VMC output to Warudo

1. In XR Animator → Output → VMC → enable, set port to `39539`
2. In Warudo → Assets → add VMC Receiver → port `39539`
3. Character → Body Tracking → assign the VMC Receiver

---

## Camera placement

Because everything runs from one webcam, placement matters:

- Stand far enough back that your full body fits in frame
- Even lighting: the AI needs to see your whole body clearly, not just your face
- Avoid busy or moving backgrounds (they confuse the pose estimator)
- Wide-angle webcam helps, or use a second monitor to see your tracking preview while you adjust position

---

## Tracking quality and limitations

XR Animator's tracking is AI estimation from video: it's genuinely impressive for what it is, but has real limits:

| Situation | What happens |
|-----------|-------------|
| Crossed arms | Estimator gets confused: avoid for complex poses |
| One limb occludes another | That limb may jump or go wrong |
| Low / uneven lighting | Tracking drops significantly |
| Fast movement | More jitter, short lag spikes |
| Sitting (upper body only) | Works well: legs just stay in default pose |

**Good for:**
- Full body tracking with zero hardware spend
- Testing how body tracking looks before buying IMU trackers
- Sitting streams where only arms + torso matter
- Recording animation clips from a webcam performance

**Not ideal for:**
- Precision movement, dance, or performance where accuracy is critical
- Situations where you frequently cross or occlude limbs

---

## Motion recording

XR Animator can record your tracked performance to a file:

- **VMD**: MikuMikuDance motion format, usable in MMD and Warudo
- **BVH**: standard motion capture format, importable in Blender and most 3D apps
- **glTF**: 3D format with animation embedded

Use this to capture motion clips from a webcam session and replay them in Warudo or edit them in Blender.

---

## Compared to hardware trackers

| | XR Animator (webcam) | SlimeVR (IMU) |
|---|---|---|
| Cost | Free | ~$150–300 |
| Setup | Open browser | Hardware + server setup |
| Tracking quality | Good for casual use | More accurate, no occlusion issues |
| Occlusion | Problem | Not an issue |
| Works seated | Yes | Yes |
| Works in dark | No | Yes |

XR Animator is the best starting point if you want to try body tracking before committing to hardware.

---
