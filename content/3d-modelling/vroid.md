---
title: "VRoid Studio"
description: "VRoid Studio is a free anime-style 3D model creator made by Pixiv. It's the fastest way to get a streaming-ready 3D avatar: you build and export without…"
weight: 9000
---
[VRoid Studio](https://vroid.com/en/studio) is a free anime-style 3D model creator made by Pixiv. It's the fastest way to get a streaming-ready 3D avatar: you build and export without any 3D modelling experience, and it outputs a VRM file that loads directly into Warudo, VSeeFace, and VRChat.

- **Cost:** Free
- **Platform:** Windows, macOS
- **Output format:** VRM

---

## What it's good for

- Getting into 3D streaming with zero budget
- Prototyping a look before commissioning a custom model
- A quick usable base that can be improved later
- VRChat use where full custom models are expensive

---

## The expressiveness problem

Out of the box, VRoid models are **not very expressive**.

VRoid exports a standard VRM blendshape set: the default expressions are Happy, Sad, Angry, Surprised, and Relaxed. These are coarse, toggle-style expressions. They're nothing like the 52-blendshape ARKit setup you get on a rigged Live2D model or a custom 3D model.

What you're missing without intervention:
- Individual eye squint / wide
- Cheek puff
- Tongue out
- Lip sync visemes (mouth shapes that change per sound, not just "open")
- Subtle brow independence
- Any custom expressions you actually want

VRoid also has limited tools for adding these yourself: the blendshape editor is basic and the documentation (especially in English) is poor.

**The result:** a VRoid model out of the box can look stiff and inert on stream, especially compared to a well-rigged Live2D or custom 3D model.

---

## Getting more expressiveness: commission a VRoid specialist

The most practical fix is to **commission someone who works with VRoid models specifically**. This is a distinct skill from general 3D modelling: a good VRoid specialist will:

- Add custom blendshapes directly in VRoid's shape editor or in Blender post-export
- Set up proper lip sync visemes for ARKit or VSeeFace lipsync
- Add expressions your character actually needs (not just the generic defaults)
- Sometimes: modify the mesh in Blender, re-import, re-export as VRM

This kind of VRoid enhancement commission is cheaper than a full custom 3D model and significantly cheaper than a Live2D rig. Look for artists who specifically list "VRoid custom blendshapes" or "VRoid enhancement" in their services.

### What to ask for

- ARKit 52 blendshapes (if you're using iPhone face tracking)
- Or at minimum: proper lip sync visemes + eye wide + cheek puff + tongue out
- Custom expressions matching your character's personality
- Brow and eye independence (left/right separately, not locked together)

---

## The English docs problem

VRoid's documentation is primarily in Japanese. The English versions of the official docs are incomplete, outdated, or machine-translated in ways that don't fully explain the tooling.

For most VRoid-specific questions (custom blendshapes, VRoid SDK, export settings for specific platforms), you'll get better answers from:

- The [VRoid Discord](https://discord.gg/vroid): active community, Japanese and English users
- Japanese Twitter/X: search `VRoid カスタム` or `VRoid 改変` for tutorials
- YouTube: English-language VRoid tutorials from community creators cover what the docs don't
- The [VRoid Hub](https://hub.vroid.com) creator community

---

## VRoid 2.0 and expression updates

Pixiv has been improving VRoid's expression capabilities. The [latest updates](https://vroid.com/en/news/5lVnsa89JKysSHBF7GJb3X) have added new expression and blendshape tooling. Check the news page for what's currently available, as the feature set is actively changing.

Even with improvements, complex expression setups still benefit from Blender post-processing or a specialist commission.

---

## VRoid vs custom 3D

| | VRoid Studio | Custom 3D (Blender) |
|---|---|---|
| **Cost to make** | Free | Expensive commission |
| **Time** | Hours | Months |
| **Expressiveness (default)** | Low | High (if built for it) |
| **Expressiveness (with work)** | Medium | High |
| **Anime style quality** | Good | Depends on artist |
| **Mesh/body customisation** | Limited | Full |
| **VRChat performance** | Poor–Medium | Depends on creator |
| **English docs** | Poor | N/A (Blender docs are good) |

---

## Improving a VRoid model yourself

If you want to do it yourself rather than commisson:

1. **Export from VRoid as VRM**
2. **Import into Blender** using the VRM Add-on for Blender
3. Add blendshapes in Blender's shape key editor
4. Set up ARKit-named shape keys if you want iPhone tracking
5. Re-export as VRM using the add-on

This requires Blender knowledge. The [VRM in Blender](/3d-modelling/vrm-blender/) page covers the export pipeline.

---
