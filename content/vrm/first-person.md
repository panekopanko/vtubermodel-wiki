---
title: "First-Person & VR Settings"
description: "VRM's first-person settings define which parts of the model are visible in first-person view: relevant for VR use where the camera sits inside the…"
weight: 690
---
VRM's first-person settings define which parts of the model are visible in first-person view: relevant for VR use where the camera sits inside the character's head.

---

## The problem

In third-person view, everything renders normally. In first-person VR, the camera is positioned inside the head. Without first-person settings:
- The head mesh clips through the camera and fills the view
- Hair and accessories block the view from inside
- The model looks fine to others but is unusable in VR

First-person settings solve this by tagging each mesh with a visibility mode.

---

## Mesh annotation modes

| Mode | Visibility | Use for |
|------|-----------|---------|
| `Auto` | App decides based on mesh position | Default: works for most meshes |
| `Both` | Always visible (first and third person) | Body, hands, clothing |
| `ThirdPersonOnly` | Hidden in first person | Head mesh, facial hair, headgear |
| `FirstPersonOnly` | Only visible in first person | HUD elements, first-person hands |

Most meshes should be `Both` or `Auto`. Only the head (and anything attached to it that would clip) should be `ThirdPersonOnly`.

---

## First-person offset

The `firstPersonBone` and `firstPersonBoneOffset` fields define where the camera sits in first-person view.

- **firstPersonBone:** Usually `head`
- **Offset:** X/Y/Z offset from the head bone origin to the eye position. Typically 0, 0.06, 0 (slightly forward and up from the head bone)

Getting this offset right matters for VR: if it's wrong, the camera sits in the wrong position relative to the body and the model looks disconnected.

---

## Setting up first-person in Blender

With the VRM addon:

1. In the VRM panel → **First Person** section
2. Set the first-person bone to `head`
3. Set the offset to match the eye position (usually small positive Y and Z values)
4. In the **Mesh Annotations** list, add each mesh and set its mode

Meshes not listed default to `Auto`.

---

## VSeeFace & Warudo

Both apps respect VRM first-person settings when in VR or first-person camera modes:

- **VSeeFace:** Uses first-person settings for its camera modes. `ThirdPersonOnly` meshes are correctly hidden
- **Warudo:** Respects first-person visibility for VR and first-person camera props

For non-VR streaming (the majority of VTubers), first-person settings have no visible effect: the camera is always in third-person. It's still worth setting correctly for completeness and VR compatibility.

---

## Practical checklist

- [ ] Head mesh tagged `ThirdPersonOnly`
- [ ] Hair that would block view from inside tagged `ThirdPersonOnly`
- [ ] Body, arms, and clothing tagged `Both`
- [ ] First-person bone set to `head`
- [ ] Offset adjusted to eye centre position
- [ ] Test in VSeeFace or Warudo first-person view if VR use is expected
