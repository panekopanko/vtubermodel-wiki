---
title: "Buying a 3D Model"
seoTitle: "Commissioning a 3D VTuber Model"
description: "How to commission a 3D VTuber model. VRM format, rigging, software compatibility, pricing, and what to verify on delivery."
weight: 210
---
Commissioning a 3D VTuber model. For vetting and platforms, see [Good vs Bad Artists](/buying/good-vs-bad-artists/).

## What's included

A streaming-ready model has a textured mesh, a skeleton, facial blendshapes, spring bone physics, a basic expression set and a VRM or FBX export. Common extras: outfits, custom hand poses, toggleable accessories, and toon shading for an anime look.

## What to check

- **Topology:** ask for wireframes. You want clean, even loops around the face, eyes and mouth, with no 5+ sided polygons where it bends and no messy dense face mesh. A very low poly count on a detailed design looks bad up close.
- **Blendshapes:** does it have the **ARKit 52**, or only basic VRM expressions (Happy, Sad, Angry, Surprised, Relaxed)? ARKit gives far better lipsync and range and is worth paying for.
- **Textures and shading:** no seams, consistent line weight, at least 2048×2048 for the face. Ask which shader they use (Poiyomi, lilToon, MToon).
- **Physics:** in demo videos, hair should flow, clothes shouldn't clip and accessories should settle without jitter.
- **Rig:** full range of motion, finger bones for hand tracking. Raise both arms and turn the head to the extremes; look for pinching.

**Red flags:** only still renders, no mention of blendshapes, no wireframes, no VRM export.
**Green flags:** demos in VSeeFace, Warudo or VRChat, a listed blendshape set, wireframes in the portfolio, VTuber experience.

## Questions to ask

- Delivered as VRM, FBX or both? Do I get the Blender or Maya source?
- ARKit 52 included? Which expressions?
- Which shader, and is it set up for my app (VRChat, Warudo, VSeeFace)?
- Spring bones included? Polygon count and VRChat performance rank?
- Revision policy for shape and proportion changes?

## Pricing

| Level | Estimate | What to expect |
|-------|---------|----------------|
| VRoid customisation | $100–400 | Free VRoid base, custom hair and textures |
| Semi-custom (Blender) | $500–1,500 | Custom model, basic blendshapes |
| Full custom | $1,500–5,000+ | Original, ARKit 52, complex clothes and physics |

## Formats

| Format | VSeeFace | Warudo | VRChat | Game engines |
|--------|---------|--------|--------|-------------|
| VRM 0.x | ✓ | ✓ | Via converter | Limited |
| VRM 1.0 | ✓ | ✓ | Partial | Limited |
| FBX | ✗ | ✓ | ✗ | ✓ |
| PMX | Via plugin | Limited | ✗ | ✗ |

Ask for VRM if streaming is the main use.
