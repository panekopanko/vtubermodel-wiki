---
title: "VRM Humanoid Bones"
description: "VRM requires a specific set of bones mapped to standardized names. This humanoid mapping is what lets apps drive the skeleton with face and body tracking…"
weight: 660
---
VRM requires a specific set of bones mapped to standardized names. This humanoid mapping is what lets apps drive the skeleton with face and body tracking without needing to know the internal bone names of the model.

---

## Required vs optional bones

| Category | Required | Optional |
|----------|---------|---------|
| Hips | Yes | - |
| Spine, Chest | Yes | UpperChest |
| Neck, Head | Yes | - |
| Eyes | No | leftEye, rightEye |
| Shoulders | No | leftShoulder, rightShoulder |
| Arms | Yes (upper, lower, hand) | - |
| Fingers | No | All 5×3 per hand |
| Legs | Yes (upper, lower, foot) | leftToes, rightToes |

The minimum viable humanoid rig is: hips, spine, chest, neck, head, both upper+lower arms and hands, both upper+lower legs and feet.

---

## Full bone hierarchy

```
root (scene object - not a VRM bone)
└── hips                          ← only bone that translates (walks/jumps)
    ├── spine
    │   └── chest
    │       ├── upperChest        (optional)
    │       │   ├── neck
    │       │   │   └── head
    │       │   │       ├── leftEye    (optional)
    │       │   │       └── rightEye   (optional)
    │       │   ├── leftShoulder  (optional)
    │       │   │   └── leftUpperArm
    │       │   │       └── leftLowerArm
    │       │   │           └── leftHand
    │       │   │               ├── leftThumbMetacarpal
    │       │   │               │   └── leftThumbProximal
    │       │   │               │       └── leftThumbDistal
    │       │   │               ├── leftIndexProximal
    │       │   │               │   └── leftIndexIntermediate
    │       │   │               │       └── leftIndexDistal
    │       │   │               ├── leftMiddleProximal ...
    │       │   │               ├── leftRingProximal ...
    │       │   │               └── leftLittleProximal ...
    │       │   └── rightShoulder (optional) - mirrors left
    ├── leftUpperLeg
    │   └── leftLowerLeg
    │       └── leftFoot
    │           └── leftToes      (optional)
    └── rightUpperLeg - mirrors left
```

---

## Bone rules

**Unique roles:** Every required bone must be assigned to exactly one bone object. A single bone cannot serve two roles (e.g. one bone cannot be both `spine` and `chest`).

**T-pose:** The model must be in T-pose at rest. Arms out horizontal, palms facing down, legs together. Any deviation from T-pose baked into the rest pose causes tracking errors.

**No rest-pose transforms:** At T-pose, humanoid bones should have zero local rotation and positive scale. Rotation and scale baked into the rest pose causes deformation issues and breaks constraints.

**Hips only translates:** The `hips` bone is the only humanoid bone that should translate (move position). All other bones rotate only. Translation on non-hip bones causes VRM constraint violations in some apps.

**Bone count:** There is no hard polygon or bone count limit in the VRM spec, but apps impose their own limits. VRChat's performance system penalises models over 150 bones total.

---

## Eye bones

`leftEye` and `rightEye` are optional but needed for gaze tracking parameters (`lookUp`, `lookDown`, `lookLeft`, `lookRight`).

They should be placed at the eye's rotation centre: roughly the centre of the eyeball, not the surface. Incorrect placement makes gaze tracking look unnatural (eyes rotate around the wrong pivot).

Alternatively, gaze can be driven entirely by blendshapes without eye bones: useful for 2D-style characters where actual eyeball rotation is undesirable.

---

## Finger bones

Fingers are optional but required for hand tracking (Leap Motion, MediaPipe hand tracking).

Each finger: 3 joints (Proximal → Intermediate → Distal), except the thumb which has Metacarpal → Proximal → Distal.

VRM 1.0 uses the `VRMC_vrm` humanoid spec finger names exactly: misnamed bones won't be recognised by hand tracking apps.

---

## Secondary bones (non-humanoid)

Hair, tails, ear, and clothing bones are not part of the VRM humanoid spec. They are regular bones added to the skeleton and driven by spring bones (physics) rather than tracking.

These should be children of the nearest humanoid bone, hair bones under `head`, tail bones under `hips`, so they follow body movement before physics is applied.
