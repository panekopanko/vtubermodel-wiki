---
title: "Stream Deck Integration"
description: "Stream Deck (Elgato) is a physical control surface with LCD buttons. For VTubing, it's the cleanest way to trigger expressions, switch scenes, toggle…"
weight: 980
---
Stream Deck (Elgato) is a physical control surface with LCD buttons. For VTubing, it's the cleanest way to trigger expressions, switch scenes, toggle props, and fire effects without fumbling for keyboard shortcuts mid-stream.

---

## Models

| Model | Buttons | Notes |
|-------|---------|-------|
| Stream Deck Mini | 6 | Cheapest: enough for basics |
| Stream Deck MK.2 | 15 | Most popular, good balance |
| Stream Deck XL | 32 | Full setup, multiple pages |
| Stream Deck + | 8 + 4 dials | Dials useful for audio mixing |
| Stream Deck Pedal | 3 foot pedals | Hands-free triggers |
| Stream Deck Mobile | Any count | Phone app: free to try |

Most VTubers use the **MK.2** (15 keys) or **XL** (32 keys). The MK.2 is enough for one page of scene/expression controls; the XL gives room for multiple pages without switching.

---

## Basic OBS integration

The Stream Deck OBS plugin (built-in) connects directly via obs-websocket.

1. Install obs-websocket plugin in OBS (4.x or 5.x)
2. In Stream Deck app → go to OBS plugin → connect
3. Assign buttons:
   - **Scene switch**: cuts to a named OBS scene
   - **Source toggle**: shows/hides a specific source
   - **Start/stop stream**: streaming controls
   - **Start/stop recording**
   - **Mute/unmute audio source**: mic, desktop audio

---

## Connect your VTuber app

The OBS side above is the same for 2D and 3D. Avatar controls depend on the app; anything with keyboard hotkeys (VSeeFace, VNyan) also works through Stream Deck's **Hotkey** action.

### VTube Studio (Live2D)

VTube Studio has a **Stream Deck plugin** on the Elgato Marketplace.

Actions available:
- **Trigger Hotkey**: fires any VTS hotkey (expressions, toggle items, trigger animations)
- **Toggle Expression**: on/off for a specific expression
- **Toggle Item Scene**: show/hide items in the scene

#### Setup

1. Install VTube Studio Stream Deck plugin
2. In VTube Studio → Plugins → enable Stream Deck access
3. In Stream Deck app: drag VTS actions onto buttons
4. Assign the hotkey/expression/item to each button

### Warudo (3D)

Warudo supports Stream Deck via its **Stream Deck plugin** (available from the Warudo docs/Discord).

#### Expression triggers

In Warudo Blueprint:
```
[On Stream Deck Button: page=1, key=3]
    → [Set Character Expression: "Happy"]
```

Or use Warudo's built-in hotkey system: assign expressions to keyboard keys, then map those keys to Stream Deck buttons via the Stream Deck "Hotkey" action.

#### Prop toggles

```
[On Stream Deck Button: page=1, key=5]
    → [Set Asset Active: prop_hat, Toggle]
```

#### Scene switches

```
[On Stream Deck Button: page=2, key=1]
    → [Fade Screen: black, 0.3]
    → [Wait: 0.3]
    → [Load Scene: scene_gaming]
    → [Fade Screen: clear, 0.3]
```

---

## Suggested button layout (15-key MK.2)

### Page 1: Expressions

```
[Happy]    [Sad]      [Angry]
[Surprised][Nervous]  [Smug]
[Neutral]  [Tired]    [Custom 1]
[Cam: Wide][Cam: Close][Cam: Main]
[BRB]      [Stream]   [Record]
```

### Page 2: Props & Scene

```
[Hat on]   [Hat off]  [Glasses]
[Sparkles] [Hearts]   [Lightning]
[Scene: Chat][Scene: Game][Scene: Karaoke]
[Mute Mic] [Desk Audio][Alert Test]
[Blank]    [Blank]    [Blank]
```

---

## Streamer.bot integration

Streamer.bot is automation software that reacts to stream events (subs, follows, chat commands, channel points). Combine with Stream Deck for both manual and automated triggers.

Stream Deck → Streamer.bot: use the Streamer.bot Stream Deck plugin to trigger actions from physical buttons.

Streamer.bot → Warudo: Streamer.bot sends websocket messages → Warudo blueprint listens → fires effects.

Example chain:
```
Viewer redeems channel points
    → Streamer.bot fires action
    → WebSocket message to Warudo
    → Blueprint spawns confetti + plays sound
```

---

## Multi-page organization tips

| Page | Contents |
|------|---------|
| 1 | Expressions: one button per expression |
| 2 | Props + effects |
| 3 | Scene switches |
| 4 | OBS controls (mute, scene, record) |
| 5 | Alert tests / Streamer.bot manual triggers |

Use **folders** (multi-action) to group related commands. A single button can: switch expression + toggle prop + switch camera all at once.

Use **icons**: label every button with a clear icon or short text. In a stream you don't have time to read. Bright, high-contrast icons are fastest to scan.

---

## Stream Deck Mobile (free trial)

If you want to test a Stream Deck workflow before buying hardware, the **Stream Deck Mobile** app (iOS/Android) works identically to physical hardware. It connects to the same software over WiFi. Free 30-day trial, then subscription.

Good for: testing your layout, travel setups, secondary display for a second page.
