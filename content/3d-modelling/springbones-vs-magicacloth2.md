---
title: "Spring Bones vs MagicaCloth 2"
description: "Two approaches to real-time cloth and hair physics for 3D VTuber models."
weight: 620
---
Two approaches to real-time cloth and hair physics for 3D VTuber models.

---

## Overview

| | VRM Spring Bones | MagicaCloth 2 |
|--|-----------------|---------------|
| Type | Built-in VRM spec | Unity plugin (paid) |
| Where it runs | Any VRM-compatible app | Unity builds only |
| Setup | In Blender / VRM addon | In Unity |
| Physics quality | Basic spring physics | Full cloth simulation |
| Performance | Lightweight | Higher CPU cost |
| Compatibility | Universal | Unity/Warudo only |
| Cost | Free | ~$80–100 USD |

---

## VRM Spring Bones

Spring bones are part of the VRM specification. They work in any VRM-compatible application, VSeeFace, Warudo, VRChat (with converter), VRM Posing Desktop, without any additional setup on the app side.

**Physics model:** Verlet integration. Each bone has stiffness, drag, gravity, and collision detection.

**Best for:**
- Hair: long strands, twin tails, side pieces
- Simple accessories: earrings, ribbons, loose clips
- Tails
- Loose clothing edges (skirt hem, sleeves)

**Limitations:**
- Only sphere and capsule colliders (extended collider spec adds planes and inside-shapes)
- No mesh-to-mesh collision: bones can clip through other meshes unless colliders are placed carefully
- No true cloth simulation: clothing doesn't drape, fold, or wrinkle dynamically
- Each chain is independent: adjacent chains don't interact

---

## MagicaCloth 2

A Unity plugin that adds a full cloth simulation system. Works on both skinned meshes (clothing) and bones.

**Physics model:** Position-based dynamics (PBD). Simulates constraints between cloth vertices, creating realistic draping, folding, and stretching.

**Best for:**
- Full cloth simulation: capes, skirts, loose outfits that need to drape
- Layered clothing interaction: jacket over shirt, skirt over body
- Cloth that needs to react to character pose (not just gravity + wind)
- High-quality hair when you need strands to interact with each other

**How it works in Warudo:**

Warudo runs on Unity under the hood and supports MagicaCloth 2. Models exported with MagicaCloth 2 configured in Unity will have their simulation active in Warudo.

The model must be set up through Warudo's SDK / Unity pipeline, not just exported as VRM. It's a Unity project workflow.

---

## When to use each

### Use spring bones when:
- Your model will be used across multiple apps (VSeeFace, VRChat, Warudo, all of them)
- You need quick physics setup without a Unity workflow
- Hair/accessory physics are sufficient: you don't need cloth simulation
- Performance is a concern (more viewers, lower-end streaming PC)

### Use MagicaCloth 2 when:
- You stream primarily in Warudo
- Your outfit has complex cloth: flowing cape, heavy skirt, loose fabrics
- You want cloth that reacts to pose changes (sitting, crouching) as well as motion
- The visual upgrade is worth the additional Unity setup time

### Combine both:
Some rigs use spring bones for hair and accessories, and MagicaCloth 2 for clothing. The two systems can coexist in the same model.

---

## Setting up MagicaCloth 2

Step-by-step setup for BoneCloth and MeshCloth, plus every key parameter, is on [MagicaCloth 2](/warudo-model/magicacloth2/).

## Performance comparison

Spring bones are computationally cheap, even complex hair with many chains adds minimal CPU cost.

MagicaCloth 2 uses multi-threaded PBD simulation:
- Light cloth (skirt, simple cape): minimal impact on modern hardware
- Heavy simulation (many cloth vertices + self-collision): noticeable CPU cost
- Self-collision (cloth against itself) is the most expensive option: enable only where needed

On a mid-range streaming PC (Ryzen 5 5600X), typical MagicaCloth 2 setups run fine alongside OBS and Warudo. Very complex setups (many cloth objects + high vertex count) may need optimization.
