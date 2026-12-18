---
title: "Mouth"
seoTitle: "Live2D Mouth Art Separation: Layer Example for Talking"
description: "How to cut the mouth for Live2D: an example layer tree, how much to separate, Japanese vs Western art needs, drawing tips and common mistakes."
weight: 284
---
The mouth is **tracked movement**, and viewers watch it the whole time you talk. A mouth that breaks mid-sentence ruins the model. Rigging it: [Mouth](/live2d/mouth/).

## Example

```
[Mouth]
  Lip_Upper_Ln       upper lip line
  Lip_Lower_Ln       lower lip line
  Teeth_Upper
  Teeth_Lower
  Tongue
  Mouth_Interior     the dark inside, bigger than the widest opening
  Mouth_Backdrop     flat fill behind the interior (advanced)
```

## How much to separate

| Level | Layers | You get |
|-------|--------|---------|
| **Beginner** | Upper and lower lip, mouth interior | Mouth open, smile and frown |
| **Medium** | Adds upper and lower teeth, mouth corners | Clean talking, all standard mouth shapes |
| **Advanced** | Adds tongue, mouth backdrop | Tongue out, wide shouts without gaps |
| **PerfectSync** | Lips split into halves and corners | All the ARKit mouth shapes: see [Separation for PerfectSync](/live2d/vbridger-art-separation/) |

## Drawing it

- **Extend the skin past the outer edges of both lips,** so they cover the inner mouth when it opens.
- **Make the interior bigger than the widest opening,** flat or a subtle gradient, darker than everything else.
- **Pick the opening method first.** The Japanese method (mouth opens upward) needs room above the mouth. The Western method (follows the jaw) needs a separate chin and jaw line. See [Japanese vs Western](/live2d/mouth/#mouth-opening-japanese-vs-western-method).
- **The tongue costs nothing.** Keep it flat and simple.

## Common mistakes

| Mistake | Result |
|---------|--------|
| Teeth merged with lips | Lips can't move without the teeth |
| Interior only as big as the drawn mouth | Gaps when the mouth opens wide |
| Lip line drawn as one closed shape | Can't open without redrawing |
