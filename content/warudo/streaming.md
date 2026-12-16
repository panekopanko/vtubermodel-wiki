---
title: "Streaming & Output in Warudo"
description: "Get Warudo into OBS: Spout2 with transparency and zero latency, window capture with chroma key, or NDI."
weight: 820
---
Getting Warudo into OBS is the same as for any VTuber app, 2D or 3D: send it over **Spout2**. The full setup, encoder settings and mic sync are in [OBS Settings & Spout2](/streaming/obs-settings/). This page covers the Warudo-specific parts.

## Spout output in Warudo

Enable **Spout output** on your camera, with alpha (transparency) on, then add a **Spout2 Capture** source in OBS and pick Warudo's sender.

If Spout won't work, the fallback is chroma key: camera → Background → solid **#00FF00**, Window Capture in OBS, then a **Chroma Key** filter. Edges will be rougher.

## Streaming directly from Warudo

Warudo has a built-in stream output:

Settings → **Streaming** → enter RTMP URL and stream key → Start Stream

This works but most streamers prefer using OBS for scene mixing, alerts, and chat overlays.

## Recording

Settings → **Recording** → set output path, codec, resolution → Start Recording

Warudo records the viewport directly. Use this for clean model recordings without OBS.

## Multi-scene streaming workflow

A typical live setup:

| Scene | Contents |
|-------|---------|
| Main | Character + background, standard camera |
| Facecam close-up | Tighter camera, different angle |
| Starting soon | Static or animated overlay scene |
| BRB | Loop animation, no tracking |

Switch between scenes via hotkeys bound in Warudo, or via Stream Deck using the Warudo Stream Deck plugin.

## Performance tips

- Set viewport resolution to match stream output (1920×1080): don't render at 4K if streaming at 1080p
- Disable physics on objects not visible in the camera
- Reduce particle count on effects not in frame
- Use Spout output instead of window capture: lower CPU cost
- Close other GPU-heavy applications while streaming

## VTube Studio relay

If your face tracking runs through VTube Studio (e.g. for a Live2D model), you can relay the tracking data to Warudo via the VTube Studio plugin protocol: both apps run simultaneously and Warudo receives the param values from VTS.

Useful if you want VTS plugins (alerts, hotkeys) while using Warudo for the environment.
