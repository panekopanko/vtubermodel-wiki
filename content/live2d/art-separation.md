---
title: "Art Separation Basics"
seoTitle: "Live2D Art Separation: Layer Structure for Rigging"
description: "How to prepare art for Live2D rigging. Layer separation guide: what needs separating, naming conventions, common mistakes, and PSD structure."
weight: 280
---
Art separation splits a finished illustration into layers Live2D can move independently. It decides what the rigger can do: poor separation means missing features, not just extra work.

## PSD requirements

| Setting | Value |
|---------|-------|
| Format | `.psd` (`.psb` only if your Cubism version supports it) |
| Colour mode | RGB, 8-bit per channel, sRGB |
| Resolution | 72 dpi for streaming, 300 dpi for print |
| Canvas | 3000–4000 px wide, 6000–8000 px tall |

At 1080p the head should be at least 1920 px wide. You can scale down later but never up, though very large files make Cubism heavy.

**Centre the model** on the canvas so symmetric parts are easier to rig (Clip Studio: View → Grid with a 1000 px centre grid; Photoshop: View → New Guide at 50%). Draw the face front-on and symmetrical.

**Left and right are the model's**, not the viewer's: the side on your screen's left is the model's right. Name every layer this way.

## Layer rules

- **Groups become Parts, layers become ArtMeshes.** Nest groups for nested parts.
- **One moving part, one layer.** Cubism can't split a merged layer.
- **Merge each part to one flat layer before import.** Cubism can't import clipping masks or effects. Keep a working file and import a merged copy: `name_separation.psd` → `name_import.psd` (version as `name_import_t01.psd`).
- **Unique names.** Duplicate names can silently delete layers.
- **Hidden layers still import.** Delete what you don't want.
- **Blend modes:** only Normal, Add (highlights, glow) and Multiply (shadows) work. Swap Screen, Overlay and others for these or merge them in. Layer masks must be merged. Opacity is kept and can be animated.
- **No canvas-sized clipping layers.** Trim or merge them.

## Naming

No spaces (`LEyeLineTop` or `L_Eye_Line_Top`), never `Layer 1`, and include the side. Use the form `[Side][Part][Number]`, e.g. `LForearm`, `FrontHairCenter`, `BackHairB`. Prefixes: `L`/`R`, `Mid`, `Upper`/`Lower`, `Front`/`Back`, `Inner`/`Outer`.

## Folder structure

Group by body part, then side, then depth (front layers higher):

```
[Front parts & expressions]  one subfolder per toggle
[Head]
  [FrontHair]  LBang, MidBang, RBang
  [SideHair]   LSideHair, RSideHair
  HairShading
  LEyebrow, REyebrow
  [LEye]  LHighlight, LPupil, LIris, LUpperLash, LSideLash, LLowerLash, LLid, LEyeWhite
  [REye]  same as LEye
  Nose
  [Mouth] UpperLip, LowerLip, UpperTeeth, LowerTeeth, Tongue, InnerMouth
  Blush, FaceBase, LEar, REar
[Torso & Neck]  Outerwear, Chest, [Neck], BaseTorso, [TorsoBack]
[LowerHalf]     Skirt, [LLeg], [RLeg]
[Arms]          [LArm] LForearm, LHindArm, LHand / [RArm]
[BackParts]     [BackHair] (each long strand), BackHairBase, Tail, Wings
```

Gap-filling layers go in their own group below the main parts (see [Back-face Fill](/live2d/backface-fill/)).

## How much to separate

| Tier | Face | Hair | Body | You get |
|------|------|------|------|---------|
| **Beginner** | Eye whites, irises, upper lashes, brows, upper and lower lip, mouth interior, face base | One layer each for front, side, back | Head and torso | Blink, mouth open, head tilt, basic hair physics |
| **Medium** | Adds pupils, highlights, lower lashes, blush, nose, ears, mouth corners, teeth, jaw outline, neck | 4–6 layers, accessories separate | Torso, upper and lower arms, main outfit | Full face tracking, winks, all standard expressions, head XYZ, arm sway |
| **Advanced** | Adds upper and lower eyelids, tongue, mouth backdrop, nostrils | 8–14+ layers, every clump that moves differently | Torso front and back, shoulders, hands (or fingers), every clothing layer and accessory | Smooth turns, full-body motion, layered hair and outfit physics, micro-expressions |

For PerfectSync, the mouth needs more: see [Separation for PerfectSync](/live2d/vbridger-art-separation/).

## Notes by area

- **Eyes:** lashes, highlights, iris and pupil can be split further (separate highlights jiggle on blinks). Brows can sit above or below the hair.
- **Mouth:** extend skin past the outer edges of both lips so they cover the inner mouth when it opens.
- **Nose:** keep it mostly symmetrical. One that leans looks wrong on turns.
- **Ears:** draw the whole ear even where the face covers it. Animal ears need front and back layers.
- **Face base:** no hard shading (it stretches on turns). Keep soft blush on the base and strong blush on its own toggle layer. Separating the outline lets the chin line fade when looking up.
- **Hairline:** add a thin "buzzcut" layer over the head so turns don't show bald spots.
- **Hair:** draw every strand in full even where it's covered, or gaps appear when it moves. Long hair needs 6–12 layers. Hair resting on the shoulder goes in the torso folder. Separate highlights give a parallax effect.
- **Shadows:** give each hard shadow its own Multiply layer, drawn in the full shape of what casts it. It can be clipped in Live2D. Soft shading can stay in the colour layer, but not at joints or on the face.
- **Neck:** draw it tall, up to about nose height. The rigger can shorten it but can't add what isn't drawn.
- **Arms:** forearm, upper arm and hand, with the joints fully drawn.
- **Tails:** draw them straight. Bending a straight tail looks better than straightening a curved one.

## Common mistakes

| Mistake | Result |
|---------|--------|
| Face merged with hair | They can't move separately |
| Lashes merged with eye whites | No blink |
| Both eyes on one layer | No wink |
| Teeth merged with lips | Lips can't move without the teeth |
| Hair as one layer | Moves as one rigid piece |
| Short neck, no hairline layer | Gaps and bald spots on turns |
| Hard shading on the face | Stretches on turns |
| CMYK, unmerged clipping layers | Import fails |
| Unsupported blend modes | Renders wrong |
| Duplicate names | Layers silently deleted |
| Accidental opacity below 100% | Background shows through |

## Checking before handoff

- Toggle and nudge each layer. Only that part should change.
- Push parts with Liquify or Mesh Transform, and rotate limbs around their joints, to find gaps.
- View the model against bright, contrasting backgrounds.
- Check every name is unique and meaningful.
- Remove stray pixels (Select → Color Range, or the official `Live2D_Cleaning` script). They create junk mesh points.

## Updating later

Keep the separation file. For revised parts, keep the same layer names and canvas size, and tell the rigger exactly what changed. For future outfits, draw the full body underneath so new clothes can be drawn over it.

## Further reading

- [Live2D解説① PSDの準備](https://note.com/404chill1/n/n3a29c9fbafda?hl=en) by Chill井 (Japanese, translate in your browser): a beginner's walkthrough of canvas size and cutting parts for Live2D.
- [Vtuber Template](https://assets.clip-studio.com/en-us/detail?id=1943176) on Clip Studio Assets: a drawing template file for VTuber model art.
