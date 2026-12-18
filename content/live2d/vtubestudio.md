---
title: "VTube Studio"
description: "VTube Studio (Steam / iOS / Android) by DenchiSoft is the primary app for running Live2D models. It handles face tracking input, parameter mapping,…"
weight: 420
---
VTube Studio (Steam / iOS / Android) by DenchiSoft is the primary app for running Live2D models. It handles face tracking input, parameter mapping, expressions, hotkeys, and streaming output. Most Live2D rigs are built to run in VTS.

> Official docs: [github.com/DenchiSoft/VTubeStudio](https://github.com/DenchiSoft/VTubeStudio)

---

## What it does

- Loads `.vtube.model3.json` Live2D model packages
- Receives face tracking from webcam (built-in MediaPipe), iPhone (ARKit via VBridger), or other sources
- Maps tracking input to Live2D parameters via curves
- Triggers expressions and hotkeys from keyboard, stream events, or plugins
- Outputs via Spout2 (Windows), virtual camera, or NDI for OBS capture

---

## Expressions & hotkeys

Expressions are saved keyframe states of one or more parameters. You trigger them manually (hotkey / stream deck) or automatically via streaming integrations.

| Setting | What it does |
|---------|-------------|
| **Expression** | A named snapshot: saves current param values and activates them on trigger |
| **Hotkey** | Keyboard or gamepad binding to toggle an expression |
| **Transition time** | How long the model blends from current state to expression |
| **Use fade** | Smooth interpolation on expression enter/exit |

Fades are linear. For toggles that bounce into place (glasses dropping on, ears popping up), rig a [physics switch](/live2d/augmented-physics/#physics-switch-smooth-toggles) in Cubism.

---

## Twitch & YouTube integration

VTube Studio has built-in connection to Twitch and YouTube. Stream events trigger hotkeys/expressions automatically.

### Setup

1. Open VTube Studio → **Plugins & Integrations** → **Twitch Integration**
2. Authenticate with your Twitch account
3. Map events to hotkeys

### Supported triggers

| Event | Notes |
|-------|-------|
| Channel point redemptions | Custom rewards: map each reward to a hotkey |
| Subscriptions | Tier 1/2/3 and gifted subs |
| Bits / cheers | Can threshold-gate (e.g. only trigger above 100 bits) |
| Raids | Incoming raid from another channel |
| Follows | Fires on each new follow |
| YouTube Super Chat | Amount-gated triggers |
| YouTube memberships | On new member join |

**Tips:**
- Use **one-shot expressions** (not toggle) for alerts: they play once and return to idle automatically
- Stack multiple hotkeys on a single trigger for layered reactions
- Combine with physics impulse for a physical "hit" reaction on bits/raids

---

## TITS

TITS (Twitch Integrated Throwing System) is a free overlay tool by DesktopMate / community devs that throws 3D objects at your model: bounceable items fly across the screen and interact with the model's position.

It connects to VTube Studio via the plugin API and reads the model's bone/hit area positions to land throws accurately.

### How it works

1. Install TITS from its itch.io / GitHub page
2. Configure the VTS plugin connection (API key prompt on first connect)
3. Define throwable items: images, 3D objects, physics properties
4. Map Twitch channel point redemptions or bits to specific throws
5. Items fly in from offscreen, bounce off the model's hit areas, and disappear

### Key settings

| Setting | What it does |
|---------|-------------|
| **Hit areas** | Zones on the model that items collide with: set in VTS model settings |
| **Item library** | Your collection of throwable objects: PNG, GIF, or 3D mesh |
| **Physics** | Bounciness, gravity, spin, scale |
| **Trigger** | Channel point reward name or bits threshold |

---

## VTube Studio Collab DLC

The Collab DLC (paid, available from the VTube Studio website) lets two VTube Studio instances connect together so both models appear in the same scene simultaneously.

Use case: two streamers doing a collab. Both models share the same virtual space. One person hosts, the other connects as guest. The guest model appears in the host's VTube Studio window and can be positioned alongside the host's model.

### How it works

1. One user is the **Host**: they enable Collab mode and share a room code
2. The other is the **Guest**: they enter the room code to connect
3. The guest's model loads into the host's VTube Studio instance
4. The host can reposition, resize, and layer both models
5. Both users retain independent tracking and expression control over their own model

### Notes

- Both users need VTube Studio installed; only the **host** needs the Collab DLC
- Guest model appearance is controlled by the host's scene
- Works across different networks: no LAN requirement
- The guest's model data (mesh, textures) transfers to the host session temporarily

---

## Plugin API

VTube Studio exposes a WebSocket API on port `8001` (default). Plugins authenticate with a key and can:

- Read and write any Live2D parameter value
- Trigger hotkeys / expressions
- Subscribe to events (face tracking data, expression changes)
- Inject parameter values at runtime (override tracking)

Most third-party integrations (SAMMI, Streamer.bot, TITS, Vitamins) connect through this API.

> Full API documentation: [github.com/DenchiSoft/VTubeStudio#table-of-contents](https://github.com/DenchiSoft/VTubeStudio#table-of-contents)

To allow a plugin connection: VTube Studio will show an approval prompt the first time a plugin requests access. Approve it and the plugin token is saved for future sessions.

---

## Tips

- Set expressions to **one-shot** for alert reactions so they return to neutral automatically
- Use **expression weights** to blend partial expressions: smile at 0.5 instead of full
- The **parameter editor** lets you remap input ranges per-param: use this to tune tracking response without VBridger
- **Item throws** (TITS) need hit areas defined in model settings or items will pass through
- For collab streams, have the guest test their model loads correctly in isolation before connecting
