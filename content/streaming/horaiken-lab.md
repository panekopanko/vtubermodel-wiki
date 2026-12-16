---
title: "Horaiken Lab: OBS Filters & Tools"
description: "Horaiken Lab (@HoraiChan) is a creator who makes high-quality free and paid OBS filter packs, overlays, and VTuber tools. Particularly well known in the…"
weight: 920
---
[Horaiken Lab](https://lab.horaiken.jp/) (@HoraiChan) is a creator who makes high-quality free and paid OBS filter packs, overlays, and VTuber tools. Particularly well known in the Japanese VTuber community and increasingly popular internationally.

---

## OBS Filter Packs

These are `.json` files that import directly into OBS as scene filters. Most require the **obs-shaderfilter** plugin. Each pack adds a specific visual effect to any scene, source, or transition.

### Utility / Adjustment

| Filter | Description |
|--------|-------------|
| **Adjustment Layer** | Adds a dedicated adjustment layer above all sources: apply color grading, LUTs, or effects to the whole scene without touching individual sources |
| **Adaptive Lighting** | Auto-adjusts scene brightness in response to content changes: smooths out exposure variation between different scenes |
| **Color Splash** | Desaturates everything except a selected hue: classic "accent color" effect |
| **Tilt Shift** | Simulated depth-of-field blur: makes scenes look like miniature photography |
| **Mosaic** | Pixelation/censorship filter with size control |

### Atmosphere / Ambient

| Filter | Description |
|--------|-------------|
| **Mellow Rainy Day** | Soft rain overlay with fog: calm, overcast mood |
| **Candlelight** | Warm flickering light simulation: useful for cozy/horror scenes |
| **Frosted Glass** | Applies a frosted glass blur effect over sources |
| **Horizon** | Atmospheric haze/gradient effect across scene bottom |
| **Star Glow Streaks** | Adds anamorphic lens-style glow streaks to bright highlights |
| **Turbulent Displace** | Wavy distortion: heat shimmer, underwater, dream effect |
| **Wiggler** | Subtle continuous random movement: adds "life" to static elements |

### Visual / Artistic

| Filter | Description |
|--------|-------------|
| **Anamorphic Lens** | Cinematic widescreen bokeh and lens flare artifacts |
| **Holographic Display** | Sci-fi hologram scan-line effect with color tint |
| **Old TV** | CRT scanlines, signal noise, vignette: retro television effect |
| **Retro Game Color** | Reduces color palette to simulate old hardware (Game Boy, NES, etc.) |
| **Retro Game** | Full retro game aesthetic: combines pixel reduction with color palette |

### Scene / Transition

| Filter | Description |
|--------|-------------|
| **Sci-Fi Corner Wipe** | Animated tech-style corner wipe scene transition |
| **Fractured Frame** | Glitch-style frame break effect: signal corruption aesthetic |
| **Dr. Glitch** | Full digital glitch effect: RGB shift, scan artifacts, signal dropout |
| **Glass Clock** | Decorative clock element with glass shader |
| **Billboard Live** | Makes sources appear on a 3D billboard in perspective |
| **3D Panel** | Displays any source on a 3D tilted panel: perspective card effect |
| **Urban Myth Game** | Horror game aesthetic overlay: degraded, unsettling visual treatment |
| **Refraction** | Glass refraction distortion |

---

## V+FX Tool

A standalone VTuber visual effects tool: separate from OBS, runs alongside your streaming setup.

- Real-time effects applied to your virtual avatar's scene
- Includes effects not easily replicated with shader filters
- Designed to work alongside Warudo / VSeeFace output

---

## Marshmallow Reader

An overlay tool for reading [Marshmallow](https://marshmallow-qa.com/) anonymous fan messages during streams.

- Displays incoming Marshmallow messages as an OBS overlay
- Styled display with animations
- Removes the need to alt-tab to read questions

---

## VTube Studio Keybind Connector

Bridges keyboard shortcuts to VTube Studio hotkeys.

- Define keyboard shortcuts that trigger VTS expressions or hotkeys
- Useful for triggering expressions without clicking VTube Studio manually
- Works alongside Stream Deck or any physical hotkey setup

---

## Comment Templates & Text Effects

Styled comment box templates and animated text effects for use as OBS sources or overlays.

- Pre-made comment display frames
- Text entrance/exit animations
- Optimized for stream overlays

---

## Installation (OBS Filters)

Most filters require:

1. **obs-shaderfilter** plugin: install from [OBS forum / GitHub](https://github.com/exeldro/obs-shaderfilter)
2. Download the filter pack from Horaiken Lab
3. In OBS: right-click a source or scene → Filters → `+` → **User-defined shader** → import the `.json` or load the `.glsl` file

Some packs are `.json` collections that import multiple filters at once via the **Scene Collection** import or individual filter import.

---

## Where to get them

- Main site: [lab.horaiken.jp](https://lab.horaiken.jp/)
- Most filters are free; some premium packs are paid
- Twitter/X: @HoraiChan for updates and new releases
- Booth.pm: some paid packs listed there as well
