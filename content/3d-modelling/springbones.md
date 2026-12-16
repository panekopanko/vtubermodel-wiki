---
title: "VRM Spring Bones"
seoTitle: "VRM Spring Bones: Hair & Accessory Physics"
description: "Spring bones for VRM 3D VTuber models: how they work, how to set up hair and accessory physics, colliders, and tuning parameters."
weight: 610
---
Spring bones simulate physics for hair, clothing, tails, and accessories in real time. The VRM spring bone system uses verlet integration: each bone's position is calculated from its previous position, velocity, stiffness, gravity, and drag.

> Source: [vrm.dev/en/vrm1/springbone/](https://vrm.dev/en/vrm1/springbone/)

---

## Core concepts

| Term | What it is |
|------|-----------|
| **SpringJoint** | A single node (bone) with spring bone settings |
| **SpringJointPair** | Two consecutive joints (Head and Tail): one simulation segment |
| **SpringChain** | A continuous sequence of joints (e.g. hair_a → hair_b → hair_c → hair_d) |

Chains are evaluated root-to-tip. Each segment's position depends on its parent's current position.

---

## Configuration structure

```json
VRMC_springBone:
  specVersion: "1.0"
  colliders: [...]         ← collision shapes
  colliderGroups: [...]    ← named groups of colliders
  springs: [...]           ← chains of joints
```

---

## SpringJoint parameters

| Parameter | Type | Effect |
|-----------|------|--------|
| `stiffness` | float ≥ 0 | How strongly the bone returns to rest pose. 0 = completely limp, high = very stiff |
| `gravityPower` | float | Strength of gravity applied per frame |
| `gravityDir` | [x, y, z] | Direction of gravity. Default: [0, -1, 0] (downward) |
| `dragForce` | [0–1] | Deceleration coefficient. Higher = motion dies faster, less oscillation |
| `hitRadius` | float (meters) | Radius of the collision sphere around this joint |

### Stiffness vs drag

- **Low stiffness + low drag** = very floppy, oscillates for a long time (long soft hair)
- **High stiffness + high drag** = firm, settles quickly (stiff accessory)
- **Low stiffness + high drag** = floppy but doesn't oscillate: settles fast (loose cloth)
- **High stiffness + low drag** = springy: returns fast but bounces

### Gravity direction

In glTF/VRM space, Y is up. Downward gravity is:
```json
"gravityDir": { "x": 0, "y": -1, "z": 0 }
```

In Blender (Z-up), you set this as Z = -1, which the VRM addon converts on export.

For effects like wind or upward-floating hair: adjust gravity direction and power accordingly.

---

## SpringChain configuration

```json
{
  "name": "HairLeft",
  "joints": [
    { "node": 12, "stiffness": 0.5, "dragForce": 0.4, "hitRadius": 0.02 },
    { "node": 13, "stiffness": 0.3, "dragForce": 0.4, "hitRadius": 0.02 },
    { "node": 14, "stiffness": 0.1, "dragForce": 0.3, "hitRadius": 0.02 }
  ],
  "colliderGroups": [0, 1],
  "center": 5
}
```

- `joints`: ordered from root to tip
- `colliderGroups`: which colliders this chain interacts with
- `center`: reference node for center-space evaluation (prevents world-drift)

**Important rule:** Each joint can only belong to one SpringChain. No overlap.

---

## Colliders

Colliders push spring joints away: preventing hair from clipping through the head.

### Sphere collider

```json
{
  "node": 10,
  "shape": {
    "sphere": {
      "offset": [0, 0, 0],
      "radius": 0.12
    }
  }
}
```

- `offset`: position in the bone's local space
- `radius`: collision sphere size

### Capsule collider

A cylinder with hemispherical ends: covers a larger area with fewer colliders.

```json
{
  "node": 10,
  "shape": {
    "capsule": {
      "offset": [0, 0.05, 0],
      "radius": 0.08,
      "tail": [0, -0.15, 0]
    }
  }
}
```

- `offset`: start point of capsule
- `tail`: end point of capsule
- `radius`: capsule radius

**Use capsules for:** head (instead of stacking multiple spheres), torso, upper arms.

### Collider groups

Colliders are referenced via groups. Assign groups to chains:

```json
{
  "name": "HeadColliders",
  "colliders": [0, 1, 2]
}
```

A chain only collides with its assigned collider groups, not all colliders in the scene. This lets you have hair chains that don't check body colliders, saving performance.

---

## Physics algorithm (verlet integration)

Each frame, per joint:

```
inertia    = (currentTail - prevTail) × (1.0 - dragForce)
stiffness  = Δtime × parentRotation × initialLocalRotation × boneAxis × stiffnessForce
external   = Δtime × gravityDir × gravityPower

nextTail   = currentTail + inertia + stiffness + external

// Constrain to bone length:
nextTail   = worldPos + normalize(nextTail - worldPos) × boneLength
```

The bone maintains its original length: spring bones don't stretch. They only rotate.

**State per joint:**
- `prevTail`: last frame's tip position (world space)
- `currentTail`: this frame's tip position (world space)
- `boneAxis`: the rest-state bone direction (local space)
- `boneLength`: segment length (world space, fixed)
- `initialLocalRotation`: rest rotation

---

## Evaluation space

### World space (default)

Joints evaluated in global world coordinates. Standard behavior: physics responds to world-space movement.

### Center space

Set a `center` node on the chain. Physics is evaluated relative to that node's transform instead of world space.

**Why use it:** Without a center, if you move the whole character rapidly (e.g. jumping), hair can drift dramatically in world space. A center node anchors the physics to the character's root, preventing excessive sway from fast translation.

Rules for the center node:
- Must be the chain's 0th joint or an ancestor of it
- Cannot be a joint in another SpringChain
- Cannot be a descendant of another SpringChain's joints

---

## Extended collider types (VRMC_springBone_extended_collider)

An optional extension adding three additional collider types:

### Inside sphere / Inside capsule

Constrains joints **inside** a volume rather than bouncing off the outside. Useful for keeping hair ends inside a skirt, or tails inside a bounding shape.

```json
"sphere": {
  "offset": [0, 0, 0],
  "radius": 0.3,
  "inside": true
}
```

### Plane collider

An infinite plane: joints can't pass through one side.

```json
"plane": {
  "offset": [0, 0, 0],
  "normal": [0, 1, 0]
}
```

`normal` defines which side is solid (the direction facing outward from the solid surface). Useful for floor colliders, preventing hair from going underground.

---

## VRM 0.x vs VRM 1.0 spring bones

| Aspect | VRM 0.x | VRM 1.0 |
|--------|---------|---------|
| Config unit | Hair strand (group of bones) | Individual joint |
| Properties | Inherited from group | Per-joint |
| Colliders | Spheres only | Sphere + Capsule |
| Extended colliders | No | Optional extension |
| Child reference | Always `children[0]` | Any child in children array |
| Terminal node | Auto-added at 7cm | Not auto-added |
| Center space | Supported | Supported |

---

## Tuning tips

| Problem | Fix |
|---------|-----|
| Hair flies off on fast movement | Add/lower drag force, set center node |
| Hair too stiff, barely moves | Lower stiffness |
| Hair oscillates forever | Increase drag force |
| Hair clips through head | Add/enlarge head colliders |
| Hair sinks through shoulders | Add capsule colliders to shoulders |
| Short hair floats up | Add slight downward gravity power |
| Physics looks choppy | Application-side issue: Warudo/VSeeFace physics quality setting |
