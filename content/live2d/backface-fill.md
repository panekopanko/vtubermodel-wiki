---
title: "Back-face Fill Method (Underfill)"
seoTitle: "Live2D Back-face Fill (Underfill)"
description: "How to do back-face fill and underfill for Live2D models. Filling gaps on head rotation and preventing visible edges on side views."
weight: 300
---
Back-face fill (underfill) stops see-through gaps when a Live2D head or body turns. Covered in more depth on [live2dnote.com](https://live2dnote.com/).

## The problem

When the head turns (Angle X), face parts shift and gaps open at the face edges, behind the nose and inside the hair outline. You see the transparent background. Drawing real back-of-head art fixes it but means more art and harder rigging.

## The fix

Put flat colour layers matching the skin and hair **behind** everything in the head. They're hidden at rest and only show in the gaps during a turn, so the gaps disappear. They're quick to make.

```
[Group] Head
  FaceOutline, HairFront, Eyes / Brows / Nose, Mouth, FaceBase
  Underfill_Skin      flat skin colour
  Underfill_Hair      flat hair colour
  Underfill_Outline   dark outline colour, bottom
```

## Making them in Photoshop

1. **Skin:** select the face shape, Select → Modify → Expand by 5–10 px, fill a new layer below the head with flat skin colour.
2. **Hair:** select all the hair, expand 5–10 px, fill a layer below the skin fill with the main hair colour.
3. **Outline:** a rectangle covering the head in your outline colour, at the bottom.

Eyedrop the real colours. Add no detail. For multi-coloured hair, use one fill per colour zone.

## In Cubism

Give the fills the same or a slightly larger deformer than the face, keep them at the bottom of the draw order, and exaggerate their movement slightly so they always extend past the face edge. If one shows at rest, shrink it or clip it to the face outline.

It works best with **depth enhancement**: on a turn, the near eye and brow scale up, the far ones scale down and move back, and the fills cover any holes this creates. Together they give a convincing pseudo-3D turn.
