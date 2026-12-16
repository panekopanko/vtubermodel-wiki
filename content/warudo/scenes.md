---
title: "Scene Setup in Warudo"
description: "A Warudo scene is a collection of assets, characters, cameras, lights, props, backgrounds, saved as a .warudo file. You can have multiple scenes and…"
weight: 780
---
## Scene basics

A Warudo scene is a collection of assets, characters, cameras, lights, props, backgrounds, saved as a `.warudo` file. You can have multiple scenes and switch between them live.

## Environments

Environments are 3D backgrounds that place your model in a space.

1. Assets → Add Asset → **Environment**
2. Select from built-in environments or load a custom one
3. Adjust lighting, fog, and skybox in the environment properties

Warudo supports Unity `.unitypackage` environments: a large library of community-made stages is available on Booth and the Warudo asset store.

## Lighting

| Light type | Use |
|-----------|-----|
| **Directional** | Main scene light, simulates sunlight |
| **Point** | Localized light from a point (lamp, effect) |
| **Spot** | Focused cone of light |
| **Ambient** | Global fill light, affects whole scene |

Character lighting is separate from scene lighting: you can set a dedicated **Character Light** that only affects your model for consistent look regardless of environment.

## Cameras

Warudo supports multiple cameras and smooth transitions between them.

- Each camera can have its own position, FOV, post-processing
- **Camera tracks** let you animate camera movement
- **Look at** constraint makes a camera always face your character
- Bind camera switching to stream deck or hotkeys

Useful camera setups:
- **Default**: full body or bust shot, slightly below eye level
- **Close-up**: face shot for emotional moments
- **Wide**: full stage view for big scenes or reveals

## Anchors and positioning

Use **Anchors** to define fixed positions in the scene. Attach props or cameras to anchors so they stay relative to the character when it moves.

## Scene switching

Save multiple `.warudo` scene files. Switch between them from the File menu or via blueprint hotkey nodes. Useful for:
- Different stream segments (gaming, chatting, karaoke)
- Different outfit reveals
- Multiple background options
