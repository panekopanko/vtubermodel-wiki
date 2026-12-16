---
title: "Node Constraints (VRM 1.0)"
description: "Node constraints are a VRM 1.0 feature that let one bone automatically follow or respond to another. They replace the limited muscle system from VRM 0.x…"
weight: 700
---
Node constraints are a VRM 1.0 feature that let one bone automatically follow or respond to another. They replace the limited muscle system from VRM 0.x and cover the most common cases needed for natural-looking character deformation.

Three types: **Roll**, **Aim**, and **Rotation**.

---

## Roll constraint

A Roll constraint makes a bone rotate proportionally to the twist of a source bone, around a specified axis.

**Primary use: forearm twist bones.**

When the forearm rotates (pronation/supination: palm up to palm down), a single forearm bone twists along its length. Without correction this looks like the mesh is wringing itself. A roll bone positioned halfway along the forearm can take 50% of the twist, distributing the deformation more naturally.

```
leftLowerArm rotates 60° (palm flips down)
  → leftLowerArmTwist (Roll constraint, source: leftLowerArm, weight: 0.5)
  → leftLowerArmTwist rotates 30° automatically
```

**Weight:** 0.0–1.0. 0.5 is the standard for forearm twist: takes half the source rotation. Use lower values for subtle correction.

**Axis:** Usually the bone's local Y or Z axis (the long axis of the limb). Set it to whichever axis runs along the bone's length.

---

## Aim constraint

An Aim constraint makes a bone rotate to point toward a target node.

**Primary use: sleeve deformation, cape edges, any bone that should face a specific point.**

```
leftSleeveEdge (Aim constraint, target: leftHand)
  → sleeve edge bone always rotates to point at the hand position
```

Also used for:
- Tie/scarf tip pointing downward toward a floor target
- Accessory that always faces the camera (billboard behaviour)
- Eye aim when using bone-based gaze without a dedicated eye tracking rig

**Weight:** How strongly the bone tracks the target. 1.0 = fully aims at target. Lower values blend between rest rotation and full aim.

**Aim axis:** The local axis of the constrained bone that should point toward the target. Usually the bone's positive Z or Y axis.

---

## Rotation constraint

A Rotation constraint makes a bone copy the rotation of a source bone, optionally with a weight.

**Primary use: corrective shapes, muscle response, secondary motion.**

```
leftUpperArmMuscle (Rotation constraint, source: leftUpperArm, weight: 0.3)
  → subtle muscle bulge bone follows the arm with 30% of its rotation
```

Also used for:
- Collar bone or clothing that should partially follow shoulder movement
- Hair accessory that tracks head rotation partially
- Any secondary bone that should mimic a primary bone without exactly matching it

**Weight:** 0.0–1.0. Low weights (0.1–0.3) for subtle corrective shapes. 1.0 = exact copy.

**Freeze axes:** You can constrain only specific rotation axes. e.g. copy only the Y and Z rotation of the source, not the X.

---

## VRM 0.x vs 1.0

VRM 0.x had a **muscle system** (a predefined set of deformation rules for the humanoid rig) but no general-purpose constraints. The muscle system handled some forearm twist cases but was limited and inflexible.

In VRM 1.0, the muscle system was removed and replaced by the three constraint types above, which are general-purpose and can be applied to any bone.

**If your model targets VRM 0.x:** Constraints are not available. Forearm twist and corrective shapes must be baked into blendshapes or approximated with careful weight painting.

---

## Setting up constraints in Blender

With the VRM addon:

1. Select the bone that will be driven (the constrained bone)
2. In the VRM panel → **Bone Constraints** section
3. Add a constraint: choose Roll, Aim, or Rotation
4. Set the source/target bone
5. Set axis and weight

Constraints are exported as part of the VRM 1.0 file. Apps that support `VRMC_node_constraint-1.0` (Warudo, VSeeFace) apply them at runtime. Apps that don't support the extension ignore them.

---

## Practical notes

- Constraints add no significant performance cost: they're solved once per frame as simple bone math
- Don't over-constrain: 2–4 constraints per model is typical (one per forearm twist, one or two correctives). More than that usually indicates a rigging problem rather than a constraint opportunity
- Test constraints in Warudo or VSeeFace after export: constraint behaviour in Blender's viewport and in a VRM app may differ slightly due to evaluation order
