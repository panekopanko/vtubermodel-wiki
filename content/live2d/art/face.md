---
title: "Face & Head"
seoTitle: "Live2D Face Art Separation: Face Base, Nose, Ears, Neck"
description: "How to cut the face and head for Live2D: face base, outline, nose, cheeks, ears and hairline, with an example layer tree and common mistakes."
weight: 285
---
The face base carries every head turn. It's the canvas the eyes and mouth sit on, so it's **tracked movement** too. Rigging it: [Head Turns](/live2d/head-turns/).

## Example

```
[Face]
  Nose
  Nose_Shadow        Multiply, in the full shape of the nose
  Cheek_L            blush, soft
  Cheek_R
  Blush_Toggle       strong blush for an expression toggle
  Face_Ln            outline and jaw line
  FaceBase           flat skin, no hard shading
  Ear_L
  Ear_R
  Hairline           thin "buzzcut" over the scalp
```

## How much to separate

| Level | Layers | You get |
|-------|--------|---------|
| **Beginner** | Face base | Head tilt |
| **Medium** | Adds nose, ears, blush, jaw outline | Full head XYZ, blush toggle |
| **Advanced** | Adds nostrils, cheeks split per side | Cheeks that sink, puff and squish with the mouth, PerfectSync nose sneer |

## Drawing it

- **No hard shading on the face base.** It stretches on turns. Keep soft blush on the base and strong blush on its own toggle layer.
- **Separate the outline,** so the chin line can fade when looking up.
- **Keep the nose mostly symmetrical.** One that leans looks wrong on turns.
- **Draw the whole ear,** even where the face covers it. Animal ears need front and back layers.
- **Add a hairline layer** over the head, so turns never show a bald spot.
- **Fill the gaps** behind the face with [back-face fill](/live2d/backface-fill/).

## Common mistakes

| Mistake | Result |
|---------|--------|
| Face merged with hair | They can't move separately |
| Hard shading on the face | Stretches on turns |
| No hairline layer | Bald spots on turns |
