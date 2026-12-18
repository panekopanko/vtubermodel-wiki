---
title: "Resources & Tools"
seoTitle: "Live2D Resources & Tools"
description: "Live2D rigging resources: reference links, masking guides, blendshape depth, community resources, and essential tools for riggers."
weight: 450
---
## References

| Resource | What it's for |
|----------|---------------|
| [live2dnote.com](https://live2dnote.com/) | Unofficial community wiki: parameter specs, rigging guides |
| [Character Design References](https://characterdesignreferences.com/) | Visual library for expression and pose reference |
| [FACS Cheat Sheet](https://en.wikipedia.org/wiki/Facial_Action_Coding_System) | Facial Action Coding System: maps muscles to expressions |
| [ARKit 52 Facial Blendshapes](https://miniface.org/) | Every ARKit shape with FACS, muscles and multi-angle reference videos |

## Art preparation guides

Primary references for preparing model art PSDs for Live2D rigging.

| Resource | What it covers |
|----------|---------------|
| [Faf's Live2D Commission & Model Art Guide](https://docs.google.com/document/d/1Qjz_KVuqrRUH0VhQioC5GRN0k6qNzJm1U7CijYMTe5g/) | Comprehensive guide from a rigger's POV: canvas setup, layer naming, parts separation, cleanup, commission advice |
| [Mika's Hair Splitting & Layering Guide](https://twitter.com/mikakoart) | In-depth thread on hair separation for a 3D look |
| [Himono's From-Scratch Live2D Model Course](https://www.youtube.com/playlist?list=PLs_wb_SkYSmx6bOI9LFDmQTfHmwVOuN6a) | Full model creation from sketch: intermediate to advanced |
| [Enma's Drawing for Live2D Playlist](https://www.youtube.com/@enmaart) | Basic overview, flat image conversion, 3D objects, facial parts |
| [Seshiro Olearia's Parts Separation Guide](https://twitter.com/seshiro_olearia) | JP thread: strong visual reference for high-range-of-motion separation |
| [Yueko's Cutting for Live2D Rigging VOD](https://www.twitch.tv/yueko) | Long-form walkthrough of cutting and void filling with explanations |
| [Kujamori's Furry Model Guide](https://twitter.com/kujamori) | Art separation for furry/anthro models |
| [Xaco's Parts Separation Guide](https://twitter.com/xacopng) | Simple separation overview |

## Sample model PSDs

Download and open these PSDs to see how experienced artists name, organize, and cut parts.

| Resource | Notes |
|----------|-------|
| [Live2D Official Sample Models](https://www.live2d.com/en/learn/sample/) | Official collection: look for models that include PSD files |
| [Live2D Study Material List](https://docs.google.com/spreadsheets/d/1M3EBfPvguUjTUNJ7HmJnuCMjGiNtJCjn5qFgfIMDfWA/) | Community-maintained list of models released for learning purposes |

## Masking

- **Normal mask**: clips art to a shape
- **Inverted mask**: hides art inside a shape (useful for mouth interior)
- **Offscreen drawing** (SDK 5.3+): renders mask to a separate buffer, big performance gain when many masks overlap

Minimize mask count where possible: each additional mask layer is an FPS hit.

## Blendshape Depth Enhancement

Add slight scaling/position offsets to face parts as the head turns, faking 3D depth:
- Parts closer to camera: scale up slightly
- Parts further: scale down, shift back
- Combine with rotation-type movement for convincing 3D feel

## Game Controllers / Input Devices

| Tool | Purpose |
|------|---------|
| **Nyarupad** | Gamepad → Live2D parameter mapping |
| **VINPUT** | Virtual input device, custom axis/button → params |
| **VTube Studio** | Phone/webcam face tracking, most common for streaming |
| **Vbridger** | iPhone ARKit → VTube Studio bridge, high-quality 52 blendshape tracking |

## Vbridger Tips

- Requires iPhone with Face ID (TrueDepth camera)
- Unlocks full ARKit 52 blendshapes vs. 6-DOF head tracking
- Set up mouth viseme params to match ARKit targets for best lipsync
- Calibrate in neutral expression before going live

## Community

- [live2dnote Discord](https://discord.gg/JjKuR74FZU): rigger community


## In depth

{{< live2d-resources >}}
