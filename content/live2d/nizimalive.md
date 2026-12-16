---
title: "NizimaLIVE"
seoTitle: "NizimaLIVE: Official Live2D Tracking App"
description: "NizimaLIVE guide: official Live2D face tracking app. Standalone alternative to VTube Studio for Live2D VTuber models."
weight: 440
---
[NizimaLIVE](https://nizimalive.com/en/) is the official Live2D face tracking and streaming app, made by Live2D Inc. themselves. It's a complete standalone alternative to VTube Studio: tracking, model display, OBS output, and expressions all in one place.

- **Cost:** Free tier available, paid plans from ~¥550/month
- **Platform:** Windows 11, macOS 13–15
- **Official site:** [nizimalive.com](https://nizimalive.com/en/)
- **Docs:** [docs.live2d.com/nizimalive](https://docs.live2d.com/nizimalive/en/manual/top/)

---

## What it does

```
Webcam or iPhone (nizima LIVE TRACKER app)
                 ↓
          NizimaLIVE
  (tracking + model display + output)
                 ↓
    OBS (via official plugin) → stream
```

NizimaLIVE handles the full pipeline in one app: no VBridger, no VTube Studio, no plugin chain. Load your Live2D model, connect your webcam or iPhone, and you're live. An official OBS plugin handles the capture output.

---

## Pricing

| Plan | Price | Key limits |
|------|-------|------------|
| **Free** | ¥0 forever | 40-min camera session limit, watermark on stream |
| **Indie** | ¥550/month (¥440/month annual) | No limits, commercial use: for individuals & studios under ¥10M/year revenue |
| **Business** | ¥3,300/month (¥2,640/month annual) | Same as Indie: for enterprises over ¥10M/year revenue |

The free tier is usable for testing and casual use. For streaming, the watermark and 40-minute limit make the Indie plan necessary: at ~$3.50/month it's low cost.

---

## Tracking inputs

| Input | What you need | Quality |
|-------|--------------|---------|
| Webcam | Any webcam | Good |
| iPhone | iPhone X or later + nizima LIVE TRACKER app (free) | High |
| Sony mocopi | mocopi device | Full lower-body tracking |

The iPhone tracker uses ARKit (same as VBridger's source), giving the same high-quality 52-blendshape data. The webcam path is built-in: no VBridger or Meowface needed.

---

## How it compares to VTube Studio + VBridger

| | NizimaLIVE | VTube Studio + VBridger |
|---|---|---|
| **Developer** | Live2D Inc. (official) | Third-party |
| **Setup complexity** | Single app | Multiple apps + setup |
| **iPhone tracking** | Built-in (free companion app) | Requires VBridger + iFacialMocap |
| **Webcam tracking** | Built-in | Built-in (VTS) |
| **OBS output** | Official plugin | Window/game capture or VTS plugin |
| **Full-body tracking** | Yes (Sony mocopi) | Via XR Animator + VMC |
| **Collaboration** | Up to 8 models on one screen | No native equivalent |
| **Parameter scripting** | No | Yes (VBridger Editor / Vitamins) |
| **PerfectSync support** | Yes | Yes |
| **CPU load** | Lower than VTS | Higher |
| **Platform** | Windows 11, macOS | Windows (VBridger), Win/Mac (VTS) |
| **Cost** | Free / ~$3.50/month | VBridger paid + iFacialMocap $5.99 |
| **macOS support** | Yes (with limitations) | VTube Studio only |

NizimaLIVE is meaningfully simpler to get running and officially supported. The tradeoff is less parameter scripting flexibility: there's no equivalent of VBridger's formula editor or Vitamins's JavaScript layer.

---

## PerfectSync

NizimaLIVE supports PerfectSync models. With the iPhone tracker, it drives the full 52 ARKit blendshapes just like VBridger does.

---

## macOS limitations

NizimaLIVE runs on macOS (13–15) but with restrictions:

- No virtual camera output
- No automatic updates (manual download required)
- No video recording

For macOS users, NizimaLIVE is often the most practical option since VBridger is Windows-only.

---

## Features

- Background eraser: removes background without a green screen
- Built-in expression and motion editor
- 100+ cosmetic preset items (cat ears, accessories, etc.)
- Collaboration mode: up to 8 Live2D models displayed simultaneously on one screen
- Hand tracking support (documented in tutorials)
- Parameter fine-tuning UI for eye blinks, lip sync, cheek puff, hair physics

---

## Setup

1. Download NizimaLIVE from [nizimalive.com/en/download](https://nizimalive.com/en/download/)
2. Install the OBS plugin (linked from the download page)
3. Open NizimaLIVE, sign in (free account required for license)
4. Load your Live2D model: drag VTube Studio model folder or `.model3.json`
5. Connect webcam or open the nizima LIVE TRACKER app on iPhone
6. In OBS, add the NizimaLIVE source from the plugin

---
