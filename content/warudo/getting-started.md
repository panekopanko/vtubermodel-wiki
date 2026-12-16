---
title: "Getting Started with Warudo"
description: "Warudo is available on Steam (free). Download and install, then launch."
weight: 770
---
## Installation

Warudo is available on Steam (free). Download and install, then launch.

On first launch it will ask you to set up a scene: you can start with a blank scene or load a template.

## Loading your model

1. Go to **Assets** panel → **Add Asset** → **Character**
2. Click the character asset → set **Source** to your model file
   - For VRM: point to your `.vrm` file
   - For Live2D: point to your `.model3.json` file
3. The model will appear in the scene viewport
4. Adjust position and scale in the Transform panel

## Basic scene layout

Warudo's interface has four main areas:

| Area | What it does |
|------|-------------|
| **Viewport** | 3D preview of your scene |
| **Assets** | Everything in your scene (characters, cameras, props, lights) |
| **Properties** | Settings for the selected asset |
| **Blueprints** | Node graph for custom logic and automation |

## Setting up face tracking

1. Assets → Add Asset → **Face Tracker** (choose your source)
   - **iFacialMocap**: iPhone ARKit via iFacialMocap app
   - **MediaPipe**: webcam
   - **VTube Studio**: relay tracking from VTube Studio
   - **VMC**: receive VMC protocol data
2. Set the tracking source IP/port if using phone
3. Assign the tracker to your character: select character → **Face Tracking** → link to your face tracker asset

## Setting up a camera

1. Assets → Add Asset → **Camera**
2. Position it in the viewport (or use camera gizmo)
3. Set as main camera: Properties → **Main Camera** toggle on
4. For streaming, set resolution to match your stream output (usually 1920×1080)

## First stream setup checklist

- [ ] Model loaded and positioned
- [ ] Face tracking connected and working
- [ ] Camera positioned and set as main
- [ ] Background/environment added (or transparent background enabled)
- [ ] Output configured (Spout/NDI for OBS, or Warudo's built-in stream)

## Transparent background (for OBS chroma key)

Properties → **Main Camera** → **Background** → set to **Solid Color**, then set color to green or use **Transparent** if your capture supports it.

In OBS: add a Game Capture or Window Capture source pointing to Warudo, then add a Chroma Key filter.

Alternatively, Warudo supports **Spout** output which sends frames directly to OBS with transparency without needing chroma key: cleaner result.
