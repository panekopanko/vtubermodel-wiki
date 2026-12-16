---
title: "VRM Across Platforms"
description: "How VRM models behave differently across Warudo, VRChat, and MikuMikuDance: what works, what needs converting, and what's exclusive to each."
weight: 630
---
How VRM models behave differently across Warudo, VRChat, and MikuMikuDance: what works, what needs converting, and what's exclusive to each.

---

## Platform comparison

| Feature | Warudo | VRChat | MikuMikuDance |
|---------|--------|--------|---------------|
| VRM 0.x | Native | Via converter | Plugin only |
| VRM 1.0 | Native | Via converter | No |
| FBX | Yes | Via Unity SDK | Yes |
| PMX | No | No | Native |
| Real-time tracking | Yes | Yes | No (offline render) |
| Spring bones | Native | Native | Via plugin |
| MagicaCloth 2 | Yes (Unity SDK) | Yes (Unity SDK) | No |
| MToon shader | Yes | Yes (custom ver.) | No |
| Blueprint scripting | Yes | No | No |
| Commercial streaming | Designed for it | Possible | Rendered output |

---

## Warudo

Warudo is the most VRM-friendly streaming platform. VRM 0.x and 1.0 import directly: no conversion needed.

**What works natively:**
- All VRM bones, expressions, and spring bones
- MToon 0.x and 1.0 materials
- Node constraints (VRM 1.0)
- VRM metadata and first-person settings
- Multiple VRM models in the same scene
- MagicaCloth 2 (via Unity SDK / Warudo mod pipeline)

**What requires extra work:**
- Custom shaders beyond MToon: must be built through Warudo SDK
- Very complex cloth → needs Warudo SDK Unity workflow
- Custom blueprint logic for interactive behaviors

**Coordinate system:** right-handed, Y-up (native glTF). Models load without rotation correction.

---

## VRChat

VRChat uses Unity as its engine. VRM is not a native VRChat format: it must be converted via the VRM-to-VRChat converter or manually through UniVRM + Unity SDK.

**Conversion process:**
1. Import VRM into Unity via UniVRM
2. Add VRChat Avatar Descriptor component
3. Map expressions to VRChat's Animator parameters
4. Remap spring bones to VRChat's PhysBones system
5. Upload via VRChat SDK

**VRM → VRChat gotchas:**

| Issue | Cause | Fix |
|-------|-------|-----|
| Spring bones don't work | VRChat uses PhysBones, not VRM spring bones | Convert manually or use tools like Haï's PhysBone converter |
| MToon looks different | VRChat uses its own MToon build | May need material tweaks |
| Expressions don't fire | VRChat uses Animator layers, not VRM expression system | Map via Animator/Expression Menu |
| Model too heavy | VRChat has performance ranking system | Optimize poly count, bones, materials |

**VRChat performance ranks** (avatars are ranked Poor → Good → Excellent):
- Polygons: max 70,000 for Good
- Skinned meshes: ≤2 for Excellent
- Material slots: ≤4 for Good
- PhysBone transforms: ≤32 for Good
- Bones: ≤150 for Good

High-poly, high-detail VTuber models frequently land in Poor/Very Poor. This is fine for personal use but limits what others see.

**What VRChat adds over VRM:**
- Full Avatar 3.0 system: layers of Animator control
- Expression menu (radial menu for toggling outfits, props, effects in-game)
- Particle effects, constraints, shader effects
- Contact system (avatar-to-avatar interaction)
- Multiplayer: other players see your avatar

---

## MikuMikuDance (MMD)

MMD is not a real-time streaming tool: it's an offline 3D animation and rendering application. VRM is not a native MMD format.

**Native MMD format:** PMX (and the older PMD). PMX stores the model mesh, bones, morph targets (shape keys), rigid bodies, joints, and materials in its own format.

**VRM to MMD:**
- Not straightforward: requires dedicated converters or manual rigging
- Spring bones → MMD's rigid body + joint physics system (different paradigm)
- MToon → MMD toon shader (different implementation)
- VRM expressions → MMD morphs (naming conventions differ)

**MMD to VRM:**
- Tools like `pmx2vrm` can convert, but results vary
- Bone naming conventions often need manual correction
- MMD physics may not translate cleanly

**What MMD is good for:**
- Choreographed animation with music (the original use case)
- Offline rendering with ray-trace shaders (MikuMikuRay, etc.)
- Large MMD community with free motion data, stages, and models
- Camera work and cinematic shots

**What it's not:**
- Not a streaming solution
- No face tracking
- No real-time interaction

---

## Choosing your target platform

| Your goal | Use |
|-----------|-----|
| VTuber streaming | Warudo |
| VTubing + social VR | Warudo + VRChat (separate avatar) |
| Multiplayer VR events | VRChat |
| Music video / animation | MikuMikuDance |
| Multiple apps / lightweight | VSeeFace (VRM native, free) |

Most VTubers maintain separate avatars per platform. A Warudo-optimized VRM and a VRChat-optimized avatar from the same base model is a common workflow.

---

## File format quick reference

| Format | Extension | Used in | Notes |
|--------|-----------|---------|-------|
| VRM 0.x | `.vrm` | Warudo, VSeeFace, VRChat (converted) | Most compatible |
| VRM 1.0 | `.vrm` | Warudo, VSeeFace | Newer, fewer apps |
| FBX | `.fbx` | Warudo, Unity, game engines | No avatar metadata |
| PMX | `.pmx` | MikuMikuDance | MMD native |
| PMD | `.pmd` | MMD (legacy) | Older MMD format |
| glTF | `.glb/.gltf` | Web, game engines | VRM base format |
