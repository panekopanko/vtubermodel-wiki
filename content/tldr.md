---
title: "FAQ"
seoTitle: "TL;DR: VTuber Model Quick Reference"
description: "The short version: everything you need to know about commissioning and setting up a VTuber model in one page."
weight: 50
---
## What software do I need for Live2D?

| Software | Purpose | Cost |
|----------|---------|------|
| **Live2D Cubism Editor** | Rigging | Free (Pro ~$5/mo) |
| **Photoshop / CSP / Krita** | Drawing the PSD | Varies / free |
| **VTube Studio** | Running the model | Free |
| **VBridger** | Full ARKit tracking | Paid (Steam) |

## Live2D or 3D?

**Live2D** warps 2D art to fake depth. It's the classic anime look. **3D** is a full mesh for Warudo, VSeeFace or games. It's more flexible but harder to make look 2D.

## Which face tracking?

| Setup | Quality | Cost |
|-------|---------|------|
| Webcam | Basic: blink, gaze, jaw, head | Free |
| Android + Meowface | Good: most of the 52 blendshapes | Free |
| iPhone + VTube Studio | Great: full ARKit at 60 fps | iPhone |
| iPhone + VBridger | Best: PerfectSync, precise lipsync | iPhone + paid apps |

More in the [tracking comparison](/live2d/face-tracking-comparison/).

## What is PerfectSync?

A Live2D rig with all 52 ARKit blendshapes as separate parameters, for accurate lipsync and the full range of expressions. You need an iPhone and VBridger to use it fully. See [PerfectSync](/live2d/perfectsync/).

## What is VRCFT?

VRCFaceTracking merges ARKit, SRanipal and other inputs into one shape set. It's mainly for VRChat, but its [Unified Expressions](/live2d/vrcft-unified-expressions/) are a useful reference for any rig.

## What is Warudo?

A 3D streaming app where your model lives in a scene with props, physics and automation. It handles Live2D and 3D. See [Warudo](/warudo/).

## What are the ARKit 52 blendshapes?

Apple's 52 facial values from the Face ID camera, each 0.0–1.0, one per muscle movement (blink, smile, jaw open…). They're the basis of PerfectSync. See [ARKit 52](/live2d/arkit/).
