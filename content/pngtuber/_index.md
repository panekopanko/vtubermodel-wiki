---
title: "PNGtuber"
description: "The lowest-barrier entry point to VTubing. A PNGtuber uses a small set of static or mildly animated images that swap based on mic input: mouth…"
weight: 250
aliases: ["/vtuber/pngtuber/"]
---
The easiest way into VTubing. A PNGtuber is a few images that swap based on your mic: mouth open or closed, blinking, expressions.

## How it works

The app watches your mic level. Above a threshold it shows the talking image, below it the idle one. A full set covers:

| State | Image |
|-------|-------|
| Idle | Mouth closed |
| Talking | Mouth open |
| Blinking | Eyes closed |
| Talking + blinking | Both |

The minimum is idle and talking. A good set adds blinking and 2–4 expressions (happy, angry, nervous…).

## Software

| App | Cost | Notes |
|-----|------|-------|
| **veadotube mini** | Free | Most popular, simple, OBS plugin |
| **veadotube** | Free | More states and layers |
| **[PNGtuber Remix](/pngtuber/remix/)** | Free | Bounce physics, per-state keybinds |
| **Discord** | Free | Built-in support |
| **VTube Studio** | Free | Can load PNGs as a simple model |

For collabs, add [Fuji Reactive](/pngtuber/fuji-reactive/).

## Art and cost

Transparent PNGs, all the same size and framing so they swap in place. 500–1000 px square, usually bust or face only.

| Scope | Estimate |
|-------|---------|
| Base set (2–4 states) | $50–200 |
| With expressions | $150–400 |
| Animated (bounce, blink frames) | $200–600 |

## Limits

No real face tracking, and expressions change by hotkey, not automatically. If you'll upgrade to Live2D later, ask the artist to keep hair and face parts separable.
