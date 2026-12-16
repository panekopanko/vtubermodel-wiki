---
title: "VRChat PhysBones"
description: "PhysBones is VRChat's built-in physics system for avatar hair, clothing, and accessories. It replaced the old DynamicBones system and is what VRM spring…"
weight: 740
---
PhysBones is VRChat's built-in physics system for avatar hair, clothing, and accessories. It replaced the old DynamicBones system and is what VRM spring bones must be converted to when bringing a model into VRChat.

---

## PhysBones vs VRM Spring Bones

| | VRM Spring Bones | VRChat PhysBones |
|--|-----------------|-----------------|
| Platform | Any VRM app | VRChat only |
| Setup | Unity / Blender | Unity (VRChat SDK) |
| Grabbing | No | Yes: other players can grab and pull |
| Pose saving | No | Yes: posed state can be saved |
| Chain type | Bone chain only | Chain + mesh-based |
| Colliders | Sphere, capsule | Sphere, capsule, plane |
| Performance rank | Not tracked | Tracked: high count = worse rank |
| Conversion from VRM | Manual or tools | - |

PhysBones are more interactive than spring bones: in VRChat, other players (and you) can physically grab and move physics bones in real time.

---

## PhysBone component

Add `VRCPhysBone` to the root bone of a chain.

### Integration type

| Type | Behaviour |
|------|-----------|
| Humanoid | Attaches to a humanoid bone: position calculated relative to avatar scale |
| World | Physics calculated in world space |

Use Humanoid for hair and accessories. World is rarely needed.

### Root transform

The bone the component drives. All child bones in the hierarchy are included in the chain automatically unless excluded.

### Ignore transforms

List of bones in the chain to exclude from simulation: useful when a chain forks and only one branch needs physics.

---

## Key parameters

### Pull / Spring

How strongly the bone returns to its rest position.

- **Pull:** Force pulling toward rest position (0 = no pull, 1 = instant snap back)
- **Spring:** Bounciness: higher spring = more oscillation around rest position

For hair: low-medium pull (0.1–0.3), medium spring (0.2–0.5). For stiff accessories: high pull (0.5–0.8).

### Stiffness

Resistance to bending away from the rest pose. Higher = stiffer, less fluid movement. Combine with pull to tune the overall feel.

### Gravity

Vertical bias on the simulation:
- Positive → bones are pulled downward (heavy hair, cloth)
- Negative → bones float upward (fairy wings, light wisps)

### Gravity falloff

At 0, gravity applies fully at all angles. At 1, gravity only applies when the bone is below the rest direction. Tune this to prevent hair from going limp when the character faces down.

### Immobile type

| Type | Effect |
|------|--------|
| All motion | Full simulation always |
| World (Y) | Y-axis motion is reduced: hair doesn't bounce when walking |
| Local space | Physics only from rotation, not translation |

World (Y) immobile is useful for characters with walking/locomotion animations: prevents the hair from wildly bouncing with every footstep.

---

## Limits

Limits restrict how far a bone can rotate, preventing extreme deformation.

| Type | Effect |
|------|--------|
| None | No rotation limit |
| Angle | Hard limit: bone can rotate up to X degrees from rest |
| Hinge | Rotation constrained to a single plane (like a door hinge) |
| Polar | Rotation within a cone: X and Z axes limited independently |

Hair rarely needs limits. Ears, tails, and accessories sometimes benefit from Polar limits to prevent extreme rotations when the avatar is grabbed.

---

## Collision

PhysBones support collision with `VRCPhysBoneCollider` components. Add colliders to body bones to prevent hair from clipping through shoulders and chest.

### Collider types

| Type | Shape | Use |
|------|-------|-----|
| Sphere | Ball | Head, shoulders |
| Capsule | Pill shape | Arms, legs, torso |
| Plane | Infinite flat surface | Floor, table reference |
| Inside sphere | Inward-facing sphere | Containing physics inside a volume |

Add `VRCPhysBoneCollider` to the bone where the collider should sit (e.g. `head`), set type and radius, then add it to the **Colliders** list on your `VRCPhysBone` component.

---

## Grabbing & posing

PhysBones can be set to allow or disallow player interaction:

| Setting | Effect |
|---------|--------|
| Allow grabbing | Other players can grab and pull this bone chain |
| Allow posing | Grabbed pose can be saved/locked |
| Allow collision | Other player's hands can push (without grabbing) |
| Grab movement | Affect just the grabbed bone, or the whole chain |

Enable grabbing on ears, hair, tails. Disable on clothing physics where unexpected grabbing would look wrong.

---

## Performance rank impact

VRChat's avatar performance system tracks PhysBone counts:

| Rank | PhysBone components | PhysBone transforms | PhysBone colliders |
|------|--------------------|--------------------|-------------------|
| Excellent | ≤4 | ≤16 | ≤4 |
| Good | ≤8 | ≤64 | ≤8 |
| Medium | ≤16 | ≤128 | ≤16 |
| Poor | ≤32 | ≤256 | ≤32 |
| Very Poor | Any above | Any above | Any above |

Most detailed VTuber models land in Poor or Very Poor. This is fine for personal use: other players just see a fallback if you exceed their performance setting.

---

## Converting VRM spring bones to PhysBones

VRM spring bones are not automatically converted: you must set up PhysBones manually or use a conversion tool.

**Manual process:**
1. For each spring bone chain, note the root bone, stiffness, gravity, and drag
2. Remove the `SecondaryAnimation` component (VRM 0.x) or VRMC_SpringBone data
3. Add `VRCPhysBone` to the root bone
4. Map parameters: stiffness → Pull, gravity → Gravity, drag → Spring (approximately)
5. Add colliders matching the original collider setup

**Automated tools:**
- [Haï's PhysBone converter](https://github.com/hai-vr/dynamic-bones-to-physbones-converter): converts DynamicBones (legacy) to PhysBones, can be adapted for VRM chains
- Some VRM→VRChat conversion pipelines include an automatic spring bone → PhysBone pass

Parameters don't map 1:1. Expect to retune after conversion.
