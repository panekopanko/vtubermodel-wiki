---
title: "Clothing & Accessories"
seoTitle: "Live2D Clothing Art Separation: Skirts, Frills, Accessories, Toggles"
description: "How to cut clothing and accessories for Live2D: skirts, frills, ribbons, tails and toggle folders, with an example layer tree and common mistakes."
weight: 288
---
Clothing and accessories are **physics** and **toggles**: skirts and ribbons swing, glasses and jackets switch on and off. Rigging them: [Clothing & Accessories](/live2d/clothing/).

## Example

```
[Toggle_Glasses]     one folder per toggle, at the top
[Toggle_Jacket]
[Outfit]
  Ribbon_L
  Ribbon_R
  Collar
  Frill_Hem          frills on their own
  Skirt_Front
  Skirt_Side_L
  Skirt_Side_R
  Skirt_Back         behind the legs
[Accessories]
  Earring_L
  Earring_R
[Back]               below everything
  Tail               drawn straight
  Wing_L
  Wing_R
```

## How much to separate

| Level | Layers | You get |
|-------|--------|---------|
| **Beginner** | The outfit with the torso | Moves with the body |
| **Medium** | Main outfit pieces separate | Basic skirt and accessory physics |
| **Advanced** | Every clothing layer and accessory | Layered outfit physics, toggles |

## Drawing it

- **Split a skirt into front, sides and back,** so each panel can swing on its own.
- **Draw what's underneath.** Anything that can move or toggle off needs complete art below it.
- **Put each toggle in its own folder** at the top of the PSD, so the rigger can find it.

## Tails

```
[Back]
  Tail_Tip           a separate tip colour or tuft (optional)
  Tail               drawn straight, one layer
  Tail_Shadow        Multiply, where it passes behind the body
```

- **Draw it straight.** Bending a straight tail looks better than straightening a curved one, and the rigger can pose it any way.
- **Draw the base hidden behind the body,** so no gap opens when it swings.
- **One layer is enough** for most tails: the rigger meshes it densely along its length. Split off the tip only if it should move or change colour on its own.
- **Leave room around it** on the canvas so it can swing without leaving the edge.

## Common mistakes

| Mistake | Result |
|---------|--------|
| Skirt as one layer | Swings as one stiff piece |
| Nothing drawn under a toggle | A hole when it's switched off |
| Accessory merged into hair or clothes | Can't have its own physics |
| Tail drawn curled | Can't be straightened without stretching |
