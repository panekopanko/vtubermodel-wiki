---
title: "VRM 0.x vs VRM 1.0"
description: "VRM has two active versions. Most apps support both, but they are not compatible with each other: the file structure, extension names, and behaviour…"
weight: 650
---
VRM has two active versions. Most apps support both, but they are not compatible with each other: the file structure, extension names, and behaviour differ significantly.

---

## At a glance

| | VRM 0.x | VRM 1.0 |
|--|---------|---------|
| Status | Widely supported, legacy | Current spec, growing support |
| glTF extension | `VRM` (monolithic) | `VRMC_vrm`, modular extensions |
| Spring bones | `secondaryAnimation` | `VRMC_springBone` |
| Materials | MToon 0.x | `VRMC_materials_mtoon-1.0` |
| Expression names | Joy, Angry, Sorrow, Fun | Happy, Angry, Sad, Relaxed, Surprised |
| Lipsync shapes | A, I, U, E, O | aa, ih, ou, ee, oh |
| Node constraints | Muscle system (limited) | `VRMC_node_constraint-1.0` |
| First-person | `firstPerson` | `VRMC_vrm` firstPerson block |
| VRChat support | Yes | Via converter |
| Warudo | Both | Both |
| VSeeFace | Both | Both |
| UniVRM (Unity) | Yes | Yes |

---

## VRM 0.x

VRM 0.x is the format most tools currently read. It was designed for VRChat and VSeeFace-era tooling and its design reflects that.

**Structure:** One large monolithic `VRM` glTF extension block containing everything. Bones, expressions, spring bones, first-person, metadata all in one object.

**Spring bones:** Defined in `secondaryAnimation`. Each spring bone group has a centre bone, stiffness, gravity, drag force, and collider groups. Simple but works well.

**Expressions:** Called BlendShapeMixer. Preset keys use Japanese-derived English names: `Joy`, `Angry`, `Sorrow`, `Fun`, `Neutral`. Lipsync keys: `A`, `I`, `U`, `E`, `O`. Blink: `Blink`, `Blink_L`, `Blink_R`.

**Materials:** MToon 0.x. Well-supported, but the spec is informal and implementations vary slightly between apps.

**What it lacks:**
- No rotation/aim/roll constraints: only a limited muscle system
- Limited per-expression override control
- Monolithic structure makes partial updates difficult

**When to use:** When you need the widest compatibility. VRChat, older VRM apps, anything pre-2022.

---

## VRM 1.0

VRM 1.0 is a clean redesign. The monolithic extension is replaced by separate modular extensions, each independently versioned.

**Extensions:**
- `VRMC_vrm`: core humanoid, expressions, metadata, first-person
- `VRMC_springBone`: revised spring bone spec with per-bone settings
- `VRMC_materials_mtoon-1.0`: revised MToon shader spec
- `VRMC_node_constraint-1.0`: roll, aim, and rotation constraints

**Expressions:** Renamed for clarity. `happy`, `angry`, `sad`, `relaxed`, `surprised`. Lipsync visemes lowercase: `aa`, `ih`, `ou`, `ee`, `oh`. New override flags: `overrideMouth`, `overrideBlink`, `overrideLookAt` let expressions suppress procedural animation when active.

**Spring bones:** More granular. Per-joint stiffness, gravity, drag, and hitRadius rather than group-level settings. Colliders revised with capsule and plane types.

**Node constraints:** Replace the VRM 0.x muscle system entirely. Three types:
- `Roll`: twist bone rotates proportionally to a source bone (forearm twist)
- `Aim`: bone points toward a target (sleeve deformation)
- `Rotation`: bone copies rotation from a source (corrective shapes, muscle bulge)

**What it adds:**
- Clean extension separation: easier for apps to implement partially
- Per-expression override control
- Better constraint system
- Formal MToon spec

**When to use:** For new models targeting Warudo/VSeeFace. Export a VRM 0.x version alongside for compatibility.

---

## Conversion

**0.x → 1.0:** UniVRM in Unity can convert. Some expression names need manual remapping. Spring bone settings need review after conversion: per-joint settings don't map cleanly from group settings.

**1.0 → 0.x:** Also possible via UniVRM. Constraints have no equivalent in 0.x: they're dropped on conversion.

The safest approach for a new model is to author in VRM 1.0 and export a VRM 0.x copy for distribution to apps that don't yet support 1.0.
