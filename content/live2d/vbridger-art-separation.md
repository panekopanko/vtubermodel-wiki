---
title: "Art Separation for VBridger"
description: "Standard Live2D art separation gets you a working model. VBridger art separation gets you a model that can use all 52 ARKit blendshapes: individual lip…"
weight: 290
---
Standard separation gets a working model. Separation for VBridger and PerfectSync lets the model use all 52 ARKit blendshapes: separate lip corners, lip halves, cheek puff, tongue and more. The difference is almost all in the mouth. Read [Art Separation Basics](/live2d/art-separation/) first.

A standard mouth (lips, teeth, tongue, interior) is enough for MouthOpenY and MouthForm. ARKit sends separate values for each lip corner and each half of each lip, plus rolling, puckering and funnelling, so each piece must move on its own.

## Mouth layers

| Layer | ARKit blendshapes it serves |
|-------|----------------------------|
| `Mouth_LipCorner_L` / `_R` | `mouthSmile`, `mouthFrown`, `mouthDimple`, `mouthStretch` (per side) |
| `Mouth_UpperLip_L` / `_R` | `mouthUpperUp`, `mouthPress`, `mouthRollUpper` |
| `Mouth_LowerLip_L` / `_R` | `mouthLowerDown`, `mouthPress`, `mouthRollLower` |
| `Mouth_Teeth_Upper` | `mouthUpperUp`, `mouthShrugUpper`, `mouthFunnel` |
| `Mouth_Teeth_Lower` | `mouthLowerDown`, `mouthShrugLower` |
| `Mouth_Tongue` | `tongueOut` |
| `Mouth_Interior` | The dark inside, visible when open |
| `Mouth_Backdrop` | Flat fill behind the interior |

8 layers is the minimum for useful VBridger tracking; a clean separation is 10–12. Use these explicit names, as riggers set up params by layer name.

## Drawing it

- **Lip corners:** separate shapes that reach into both lips, so each can move up and back (smile), down (frown), flat back (stretch) and tight back (dimple) without dragging the whole lip.
- **Lip halves:** split at the face's centre line with 5–10% overlap so the middle stays filled when the sides move differently.
- **Teeth:** upper and lower rows on separate layers so each can rise, drop and tilt with a pucker.
- **Tongue:** costs nothing and enables `tongueOut`. Keep it flat and simple.
- **Interior:** darker than everything else, larger than the widest opening, flat or a subtle gradient.

Outside the mouth: cheeks on their own layers (`cheekPuff`, `cheekSquint`), a nose that can raise one nostril (`noseSneer`), and brows that can deform asymmetrically or are split inner and outer (`browInnerUp`).

## Checking it

Hide every mouth layer but one. It should make sense alone and be able to move as its blendshapes need without help from other layers.

| Missing | Lost |
|---------|------|
| Lip corners merged | All one-sided smile, frown, dimple, stretch |
| Upper and lower lip merged | Per-side shapes, roll, press, shrug |
| Teeth merged | Shrugs and funnel |
| No tongue | `tongueOut` |
| Cheeks merged into the face | `cheekPuff`, `cheekSquint` |

A merged mouth still works with ARKit, but most of the 52 shapes collapse onto a few params, so you're back to standard tracking quality.
