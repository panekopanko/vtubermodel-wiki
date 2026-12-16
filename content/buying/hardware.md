---
title: "Buying Hardware for Face & Body Tracking"
seoTitle: "VTuber Hardware Guide: Cameras, Tracking & PC Requirements"
description: "Hardware guide for VTubers: face tracking cameras, iPhones, PC specs, and what you need for each type of model and software."
weight: 220
---
What to buy for the tracking quality you want. What each method can track is on [Face Tracking Comparison](/live2d/face-tracking-comparison/).

## Quick answer

| Goal | Buy |
|------|-----|
| Just starting | A good webcam (Logitech C920 or Elgato Facecam) |
| Better lipsync and expressions | A used Face ID iPhone + iFacialMocap + VBridger |
| Best face tracking | Face ID iPhone + VBridger + a PerfectSync rig |
| Hip and leg tracking (3D) | SlimeVR or HaritoraX |
| Most accurate full body | Vive Trackers + base stations |

## Webcams

VTube Studio tracks your face from a webcam with MediaPipe or NVIDIA, no phone needed. It covers blink, gaze, brows, jaw, head and basic mouth shape, but not cheek puff, tongue or detailed lipsync.

Look for 1080p at 60 fps, good low-light performance, a 70–80° field of view (wide fisheye lenses distort), and fixed focus or autofocus you can turn off (hunting focus causes jitter).

| Webcam | Notes |
|--------|-------|
| **Logitech C920 / C922** | Reliable, good in low light |
| **Logitech Brio 4K** | Better sensor |
| **Razer Kiyo Pro** | Good in low light |
| **Elgato Facecam** | Fixed focus, 1080p60 |
| **Insta360 Link** | High quality, expensive |

## iPhone

Any Face ID iPhone (XS/XR or newer) gives all 52 ARKit blendshapes through the TrueDepth camera, the best face tracking short of VR hardware. **An XS from 2018 outputs the same data as a 15 Pro**, so a cheap used one is fine.

| App | Cost | Use with |
|-----|------|---------|
| **VTube Studio** (iOS) | Free | VTube Studio on PC |
| **iFacialMocap** | $5.99 | [VBridger](/live2d/vbridger/), for PerfectSync |
| **FaceMotion3D** | $14.99 | VBridger, more options |

Mount it at eye level 30–60 cm away, light your face evenly with no strong backlight, calibrate after mounting, and keep it plugged in.

## Android

ARCore phones can run **Meowface** (free) with VBridger or VTube Studio. It uses the normal camera instead of a depth sensor, so it's a little less accurate, weaker in low light, often lacks tongue tracking, and varies by phone. If you already own a flagship Android, try it before buying an iPhone.

## Body trackers

| Type | Examples | How it works |
|------|---------|-------------|
| **IMU** | SlimeVR, HaritoraX, Mocopi | Worn sensors measure rotation |
| **Optical** | Vive Trackers | SteamVR base stations |
| **Camera** | MediaPipe, XR Animator | A webcam estimates your pose |
| **Suit** | Rokoko, Perception Neuron | Professional mocap |

Warudo supports SlimeVR, HaritoraX, Mocopi and Vive; VSeeFace uses VMC; VRChat has the best native support. Models and prices are on [Body Tracking](/bodytracking/).
