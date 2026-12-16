---
title: "VRM File Format"
seoTitle: "VRM File Format: 3D VTuber Model Standard"
description: "VRM file format reference for 3D VTuber models: what it is, how it works, version differences, and compatibility across VTuber software."
weight: 590
---
VRM is an open 3D avatar file format built on glTF 2.0, designed specifically for real-time humanoid avatars. It's the standard format for VTuber 3D models.

---

## What VRM is

- Extension: `.vrm`
- Base: glTF 2.0 binary (`.glb`) with VRM-specific extension data
- Coordinate system: right-handed, Y-up, meters
- T-pose: model must be in T-pose at rest

A single `.vrm` file contains the mesh, skeleton, textures, materials, physics, expressions, and metadata: everything needed to load and run the avatar in a compatible app.

---

## VRM 0.x vs 1.0

1.0 renames expressions (Joy → Happy, Sorrow → Sad, Fun → Relaxed), splits the format into modular extensions and adds node constraints. Warudo and UniVRM read both; VRChat needs a converter. **For new models, target 1.0 and also export 0.x** for older apps. Details: [VRM 0.x vs 1.0](/vrm/versions/).

## What's inside a VRM

| Component | What it does | Details |
|-----------|--------------|---------|
| Humanoid bones | Maps your skeleton to standard names (hips, spine, head, arms, legs; fingers optional but needed for hand tracking). Every bone unique, no rest rotation or scale. | [Bones](/vrm/bones/) |
| Expressions | Presets (`happy`, `angry`, `sad`, `relaxed`, `surprised`), visemes (`aa ih ou ee oh`), blink and gaze. Can drive blendshapes, material colours and UVs. | [Expressions](/vrm/expressions/) |
| Spring bones | Physics for hair, clothing and accessories | [Spring bones](/3d-modelling/springbones/) |
| Node constraints (1.0) | Roll, aim and rotation constraints for twist bones and correctives | [Node constraints](/vrm/node-constraints/) |
| First-person | Which meshes hide in first-person VR view | [First-person](/vrm/first-person/) |
| MToon | VRM's toon shader: shade colour, toony boundary, outline, matcap, rim | [MToon](/vrm/mtoon/) |
| Metadata | Author, thumbnail and licence: who may use it, commercially, modify or redistribute | [Metadata](/vrm/metadata/) |

## Supported apps

| App | VRM 0.x | VRM 1.0 | Notes |
|-----|---------|---------|-------|
| Warudo | ✓ | ✓ | Best VRM streaming app |
| VSeeFace | ✓ | ✓ | Free, lightweight |
| VRChat | ✓ | Via converter | Requires Unity SDK |
| VRM Posing Desktop | ✓ | ✓ | Posing tool |
| MikuMikuDance | Via plugin | No | Limited support |
| Blender | Via addon | Via addon | VRM addon required |
| Unity | ✓ (UniVRM) | ✓ (UniVRM) | Import/export pipeline |

---

## Creating VRM in Blender

See [Setting VRM Template in Blender](/3d-modelling/vrm-blender/).

Required: [VRM Add-on for Blender](https://vrm-addon-for-blender.info/en/)
