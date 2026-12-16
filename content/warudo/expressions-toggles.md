---
title: "Expressions & Toggles in Warudo"
description: "How to set up, switch, and automate expressions and prop toggles in Warudo."
weight: 800
---
How to set up, switch, and automate expressions and prop toggles in Warudo.

---

## Expressions on 3D models (VRM)

VRM models carry expressions defined in the file:

**VRM 0.x presets:** Joy, Angry, Sorrow, Fun, Surprised, + custom
**VRM 1.0 presets:** Happy, Angry, Sad, Relaxed, Surprised, Neutral, + custom

Each expression is a named set of blendshape weights (and optionally material/texture changes). Warudo reads these directly.

### Triggering expressions

In Warudo, select your character → **Expressions** panel:
- You'll see all expressions defined in the VRM
- Drag the weight slider to preview
- Assign each expression to a hotkey

At runtime, press the hotkey to set that expression. Expressions blend: you can have partial weights for subtle looks.

### Override settings (VRM 1.0)

VRM 1.0 expressions have override flags that control how they interact with procedural face tracking:

| Override | Effect |
|----------|--------|
| `overrideMouth: block` | Disables lipsync while this expression is active |
| `overrideBlink: block` | Disables auto-blink |
| `overrideLookAt: block` | Disables gaze tracking |
| `...blend` | Attenuates rather than fully blocks the procedural layer |

Configure these in Blender/UniVRM before export. Useful for: an angry expression that suppresses smile-lipsync, or a sleep expression that locks eyes closed.

---

## Expressions on Live2D models

Live2D expressions are defined in `.exp3.json` files: each file is a set of parameter values that override the tracking state.

### Loading expressions in Warudo

Character → **Expression Files** → add each `.exp3.json` from your model's export folder. Warudo reads them and makes them available as named expressions.

### Triggering Live2D expressions

Same as VRM: assign to hotkeys in the Expressions panel. The expression overlays the tracking state: tracking still drives head rotation, but expression parameters (like eye shape, brow position) are overridden.

### Blending expressions

Warudo supports expression blend weights. Set a weight below 1.0 for a partial expression, subtle embarrassed, mild tired, rather than snapping to full state.

---

## Prop toggles

A prop toggle shows or hides an object in the scene. Common uses: glasses, hat, weapon, speech bubble, particle effect.

### Basic toggle setup

1. Add your prop: Assets → Add Asset → Prop → load model
2. Position and parent to character bone if needed
3. Blueprints → New Blueprint:

```
[On Keystroke: F5]
    → [Set Asset Active: your_prop, Toggle]
```

### Toggle with expression

Combine expression + prop toggle in one keypress:

```
[On Keystroke: F5]
    → [Set Character Expression: "Smug"]
    → [Set Asset Active: prop_sunglasses, True]

[On Keystroke: F6]
    → [Set Character Expression: "Neutral"]
    → [Set Asset Active: prop_sunglasses, False]
```

---

## Outfit / costume switching

If your model has multiple outfits as separate VRM files or as separate character assets:

```
[On Keystroke: F7]
    → [Set Asset Active: character_outfit_A, False]
    → [Set Asset Active: character_outfit_B, True]
```

If outfits are blendshape-based (toggle mesh visibility within one VRM):
```
[On Keystroke: F7]
    → [Set Character BlendShape: character, "Outfit_B_Toggle", 1.0]
    → [Set Character BlendShape: character, "Outfit_A_Toggle", 0.0]
```

---

## Expression hotkey best practices

| Key range | Use |
|-----------|-----|
| F1–F4 | Camera switches |
| F5–F12 | Expressions |
| Shift+F1–F12 | Props / secondary toggles |
| Ctrl+F1–F12 | Scene switches |

Or use a Stream Deck: each key is a physical button with label.

See [Stream Deck integration](/streaming/streamdeck/).

---

## Auto-return to neutral

After an expression fires, optionally return to neutral after a delay:

```
[On Keystroke: F5]
    → [Set Character Expression: "Surprised"]
    → [Wait: 2.0]
    → [Set Character Expression: "Neutral"]
```

---

## Expression randomizer (idle variety)

Subtle idle expression variation keeps a static scene feeling alive:

```
[On Timer: 45s, Repeat]
    → [Random Int: 0, 3]
    → [Switch:
        0 → [Set Character Expression: "Neutral"]
        1 → [Set Character Expression: "Happy", weight=0.3]
        2 → [Set Character Expression: "Tired", weight=0.4]
        3 → [Set Character Expression: "Neutral"]
    ]
```

---

## Material toggles

For VRM models, expressions can change material colors: useful for:
- Blush that appears on an expression
- Eye glow during an emote
- Outfit color variation

Configure in the VRM expression data (`materialColorBinds`). In Warudo, these fire automatically when the expression is triggered at the weight defined in the VRM.

Manual material change via blueprint:
```
[Set Asset Property: character, Material.BaseColor, (1.0, 0.6, 0.6, 1.0)]
```
