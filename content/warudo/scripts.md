---
title: "Warudo Scripts You Can Steal"
description: "Ready-to-use Blueprints. Recreate them in the Warudo Blueprint editor by connecting the nodes as shown."
weight: 850
---
Ready-to-use Blueprints. Recreate them in the Warudo Blueprint editor by connecting the nodes as shown.

---

## Toggle prop on keypress

Shows/hides a prop (hat, accessory, overlay) with a hotkey.

```
[On Keystroke: F5]
    → [Set Asset Active: <your_prop>, Toggle]
```

**Variants:**
- Change `F5` to any key or Stream Deck button
- Replace Toggle with `True`/`False` for explicit on/off
- Chain multiple `Set Asset Active` nodes to toggle a group at once

---

## Cycle through expressions on keypress

Rotate through an expression list each time you press a key.

```
[On Keystroke: F6]
    → [Get Variable: expr_index]
    → [Math: Add 1]
    → [Math: Modulo <expression_count>]
    → [Set Variable: expr_index]
    → [Set Character Expression: <character>, index = expr_index]
```

Set `<expression_count>` to however many expressions your model has.

---

## Spawn effect when expression changes

Fires a particle effect when you switch to a specific expression.

```
[On Character Expression Changed: "Happy"]
    → [Spawn Particle Effect: sparkles, at character head]
    → [Wait: 2.0]
    → [Destroy Asset: spawned_sparkles]
```

Duplicate the blueprint and change the expression name + effect for each one.

---

## Auto-hide prop after N seconds

Spawn a prop and have it disappear automatically.

```
[On Keystroke: F7]
    → [Set Asset Active: <prop>, True]
    → [Wait: 5.0]
    → [Set Asset Active: <prop>, False]
```

Good for: glasses, sunglasses, headset. Pop on, auto-remove.

---

## Breathing idle (if not using physics)

Subtle scale pulse to simulate breathing on a model without physics.

```
[On Start]
    → [On Timer: 0.02s, Repeat]
        → [Get Time]
        → [Math: Multiply 0.3]   ← controls speed
        → [Math: Sin]
        → [Math: Multiply 0.005] ← controls strength
        → [Math: Add 1.0]
        → [Set Asset Property: <character>, Transform.Scale.Y]
```

Adjust the two multiply values: `0.3` is speed (lower = slower), `0.005` is how much the scale changes (keep very small).

---

## Random idle animation trigger

Fires a random idle animation every 20–40 seconds to keep the model feeling alive.

```
[On Start]
    → [On Timer: 30.0s, Repeat]
        → [Random Float: min=0, max=1]
        → [Branch: value < 0.5]
            True → [Play Character Animation: idle_look_away]
            False → [Play Character Animation: idle_stretch]
```

Add more branches with more animations for more variety.

---

## Camera switch on keypress

Cuts between two camera setups.

```
[On Keystroke: F1]
    → [Set Asset Property: camera_main, Is Main Camera, True]
    → [Set Asset Property: camera_closeup, Is Main Camera, False]

[On Keystroke: F2]
    → [Set Asset Property: camera_closeup, Is Main Camera, True]
    → [Set Asset Property: camera_main, Is Main Camera, False]
```

---

## Smooth camera transition

Lerps to a new camera position instead of cutting.

```
[On Keystroke: F3]
    → [Move Asset To: camera_main, target=camera_closeup_pos, duration=0.5, easing=EaseInOut]
```

Requires defining a camera anchor for the target position.

---

## Play sound effect on blink

Small audio ding or pop when the character blinks.

```
[On Character Blink]
    → [Random Float: 0, 1]
    → [Branch: value < 0.1]   ← 10% chance, so it doesn't fire every blink
        True → [Play Sound: blink_sfx.wav, volume=0.3]
```

---

## Screen shake on keypress

Shakes the main camera briefly: for impact moments.

```
[On Keystroke: F8]
    → [Play Camera Animation: screen_shake]
```

Or manually via a short rapid position offset sequence:

```
[On Keystroke: F8]
    → [Set Asset Property: camera_main, Position.X, 0.02]
    → [Wait: 0.05]
    → [Set Asset Property: camera_main, Position.X, -0.02]
    → [Wait: 0.05]
    → [Set Asset Property: camera_main, Position.X, 0.01]
    → [Wait: 0.05]
    → [Set Asset Property: camera_main, Position.X, 0.0]
```

---

## Scene switch with transition

Fades to black, switches scene, fades back in.

```
[On Keystroke: F9]
    → [Fade Screen: black, duration=0.5]
    → [Wait: 0.5]
    → [Load Scene: <scene_name>]
    → [Fade Screen: clear, duration=0.5]
```

---

## Twitch alert prop toggle (via WebSocket)

Requires a WebSocket bridge from your alert system. Rough structure:

```
[On WebSocket Message: type="alert", data.type="follow"]
    → [Set Asset Active: alert_prop_follow, True]
    → [Play Sound: follow_sfx.wav]
    → [Wait: 3.0]
    → [Set Asset Active: alert_prop_follow, False]
```

Set up a WebSocket server node in Warudo listening on a local port, and send messages from your alert middleware (Streamer.bot, NodeCG, custom script).

---

## Tips for building reliable blueprints

- Always add a **Wait** before chaining state changes: immediate back-to-back changes often don't render
- Use **variables** to track toggle state instead of relying on asset active state queries
- Group related nodes with comment boxes (right-click → add comment) and label everything
- Test one blueprint at a time before combining them
- Blueprints run on the main thread, so keep long Wait chains short
- If a blueprint fires multiple times unexpectedly, check if you have duplicate `On Start` or `On Timer` nodes running simultaneously
