---
title: "PNGtuber Remix"
description: "PNGtuber Remix is a free, open-source PNGtuber app with physics-based model bounce and per-state keyboard shortcuts. A built-in mini tutorial is available…"
weight: 260
---
[PNGtuber Remix](https://github.com/MudkipWorld/PNGTuber-Remix/releases/tag/V1.3.5) is a free, open-source PNGtuber app with bounce physics and per-state keybinds. There's a tutorial in the app under **About → Mini Tutorial**, and full [documentation](https://docs.google.com/document/d/1p5CSKFrBaDk-bDVbm13CNPw3AkUdGX1o_BnKcr2oi40/edit?tab=t.0).

## Setup

1. Download the zip for your OS from **Assets** on the [releases page](https://github.com/MudkipWorld/PNGTuber-Remix/releases/tag/V1.3.5), unzip it and run `PNGTuber-Remix`.
2. **Files → Open** your model. Scroll to zoom; drag with the middle mouse button to move it.

## Settings

| Setting | What it does |
|--------|-------------|
| **Bounce** tab | Bounce physics while talking (varies by version) |
| Auto-Load Model | Opens your last model on launch |
| Follow Mouse Screen | Which monitor it follows the mouse on |
| Max FPS | Lower to 60 or below if physics feel off |
| Audio → Volume | Mic threshold that triggers the bounce |
| Audio → Delay | How long it stays "talking" after you stop |
| Audio → Used Microphone | Input device |
| States Remap | Keybinds for each state (expressions, poses) |

## OBS

1. In Remix: **Mode → PNGTube**, then **BG Color → Transparent**.
2. In OBS, add a **Game Capture** source:

| Property | Value |
|----------|-------|
| Mode | Capture specific window |
| Window | `{PNGTuber-Remix V1.3.5 (DEBUG)}` |
| Window Match Priority | Match title, otherwise find window of same executable |
| Allow Transparency | ✓ |
