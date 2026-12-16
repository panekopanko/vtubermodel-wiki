---
title: "Avatar 3.0: Toggles, Triggers & Expressions"
description: "VRChat's Avatar 3.0 system is the full expression and interaction system for VRChat avatars. It replaces Avatar 2.0's limited expression system with…"
weight: 730
---
VRChat's Avatar 3.0 system is the full expression and interaction system for VRChat avatars. It replaces Avatar 2.0's limited expression system with Animator-driven layers, a parameter system, and an in-world radial menu.

---

## How it works

Everything on a VRChat avatar is driven by an **Animator Controller** with multiple layers. Each layer controls something different: gestures, expressions, outfits, idle animation, locomotion. All layers run simultaneously and blend together.

**Parameters** are variables that the Avatar 3.0 system reads and writes. Tracking data, gestures, menu inputs, and contacts all write to parameters. Animator layers read parameters and transition between states.

---

## Parameter types

| Type | Size | Use |
|------|------|-----|
| Bool | 1 bit | On/off toggles: outfit, prop, expression |
| Int | 8 bits (0–255) | Multi-state selection: expression presets, outfit sets |
| Float | 32 bits | Continuous values: face tracking, blend values |

Parameters are synced to other players over the network, but syncing costs bandwidth. Bools are cheapest. Limit float parameters to what's actually needed.

### Built-in parameters (auto-written by VRChat)

| Parameter | Type | Value |
|-----------|------|-------|
| `VelocityX/Y/Z` | Float | Movement speed on each axis |
| `Grounded` | Bool | Whether the avatar is on the ground |
| `Seated` | Bool | In a station/chair |
| `AFK` | Bool | AFK detection |
| `GestureLeft / GestureRight` | Int | Hand gesture index (0–7) |
| `GestureLeftWeight / RightWeight` | Float | Gesture blend weight |
| `AngularY` | Float | Rotation speed |
| `Upright` | Float | How upright the avatar is |
| `IsLocal` | Bool | True only for the local player |
| `TrackingType` | Int | Tracking type (desktop, 3pt, full body) |
| `VRMode` | Int | 0 = desktop, 1 = VR |

---

## The radial expression menu

The Expression Menu is the in-world radial dial that players open to control their avatar. Each menu can contain up to 8 items:

| Item type | Effect |
|-----------|--------|
| Toggle | Flips a Bool parameter on/off |
| Button | Sets a parameter while held, resets on release |
| Radial | Controls a Float parameter with a circular slider |
| Sub-menu | Opens a nested menu |
| Two-axis puppet | Controls two floats simultaneously (X/Y stick) |
| Four-axis puppet | Controls four floats (L/R/U/D) |

Build your menus in `VRCExpressionsMenu` assets and assign them in the Avatar Descriptor.

---

## Animator layers

### Layer stacking

Layers are evaluated top-to-bottom and blended using their weight and blend mode:

| Layer | Purpose |
|-------|---------|
| Base | Locomotion: walk, run, idle, jump |
| Additive | Additive blending on top of Base (breathing motion, subtle sway) |
| Gesture | Hand and arm gestures |
| Action | Full-body override actions (sit down, dance) |
| FX | Everything else: toggles, expressions, outfit changes, effects |

The **FX layer** is where nearly all avatar customisation goes. Outfit toggles, blendshape expressions, shader property animations: all FX layer.

### Writing a toggle

1. Create a Bool parameter (e.g. `HatToggle`)
2. Add it to the Expression Menu as a Toggle
3. In the FX Animator:
   - Create two states: `HatOFF` and `HatON`
   - In `HatOFF`: animate `Hat_Mesh.isActive = false`
   - In `HatON`: animate `Hat_Mesh.isActive = true`
   - Add transitions: `HatToggle == false → HatOFF`, `HatToggle == true → HatON`
4. Set transition duration to 0 for instant toggle

### Writing a blendshape expression

1. Create a Bool or Int parameter (e.g. `ExpressionHappy`)
2. In the FX Animator, create a state with an Animation clip
3. In the Animation clip, key the blendshape weight at frame 0: `SkinnedMeshRenderer.blendShape.HappySmile = 100`
4. Transition to this state when `ExpressionHappy == true`

---

## Contacts

VRChat's contact system lets avatars interact physically: touching another avatar can trigger animations.

### Contact Sender

A component on your avatar that emits a signal when it intersects a Contact Receiver.

- Add `VRCContactSender` to a bone
- Set a tag (e.g. `Hand`, `Finger`)
- Set a collision shape (sphere/capsule)

### Contact Receiver

Receives signals from Contact Senders and writes to a parameter.

| Type | Effect |
|------|--------|
| Constant | Writes 1.0 while in contact, 0.0 when not |
| OnEnter | Writes 1.0 for one frame on enter, then 0.0 |

Add `VRCContactReceiver` to a bone, set the tag to match the sender tag you want to receive, and set the parameter it writes to.

Common uses: petting head (head receiver + parameter → ear wiggle animation), hand-holding (palm receiver + toggled pose), fist bump triggers.

---

## Outfit / prop toggles: best practices

- Use a single Int parameter with sub-states rather than one Bool per outfit (saves parameter memory)
- Keep Write Defaults **consistent** across all states in a layer: either all On or all Off. Mixed Write Defaults causes expression bleed-through
- Use a separate FX layer per feature group (one layer for outfits, one for expressions, one for props): easier to debug
- Set transition duration to 0 unless you specifically want a blend

---

## Parameter memory budget

VRChat avatars have a 256-bit parameter memory limit for synced parameters:

| Type | Cost |
|------|------|
| Bool | 1 bit |
| Int | 8 bits |
| Float | 8 bits (quantised for sync) |

Local-only parameters (not synced) don't count against the budget. Mark parameters as local if other players don't need to see them.
