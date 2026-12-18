---
title: "Hair"
seoTitle: "Live2D Hair Art Separation: Layer Example by Clump"
description: "How to cut hair for Live2D: front, side and back clumps, highlights and shadows, with an example layer tree, levels of separation and common mistakes."
weight: 286
---
Hair is **physics**: it swings and settles after the head moves. It can only move the way it was cut. Rigging it: [Hair](/live2d/hair/).

## Example

```
[Hair_Front]
  Hair_Front_HL      highlights, for parallax
  Hair_Front_L
  Hair_Front_Center
  Hair_Front_R
  Ahoge
[Hair_Side]
  Hair_Side_L
  Hair_Side_R
Hair_Shadow          Multiply, cast on the face
[Hair_Back]          below the head and body
  Hair_Back_1        one layer per long strand
  Hair_Back_2
  Hair_Back_3
  Hair_Back_Base     the mass behind the head
```

## How much to separate

| Level | Layers | You get |
|-------|--------|---------|
| **Beginner** | One each for front, side and back | Basic sway |
| **Medium** | 4–6 layers, accessories separate | Front, side and back moving on their own |
| **Advanced** | 8–14+, every clump that moves differently | Layered, natural hair physics |

## Drawing it

- **Draw every strand in full,** even where another strand covers it, or gaps open when they swing apart.
- **Long hair needs 6–12 layers.** Split wherever a clump would swing differently.
- **Hair resting on the shoulder** goes in the torso folder, so it moves with the body.
- **Separate highlights** give a parallax effect when the head turns.
- **Give hard shadows their own Multiply layer,** drawn in the full shape of what casts them.

## Common mistakes

| Mistake | Result |
|---------|--------|
| Hair as one layer | Moves as one rigid piece |
| Strands cut where they overlap | Gaps when they move |
| Back hair in the head folder | Moves in front of the body |
