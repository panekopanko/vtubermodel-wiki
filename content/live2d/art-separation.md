---
title: "Art Preparation"
seoTitle: "Live2D Art Preparation: Separating a VTuber Model Part by Part"
description: "Preparing art for Live2D: what to separate for each layer of the rig, examples by part, PSD settings, layer rules, naming and exporting."
weight: 280
---
Art separation splits a finished illustration into layers Live2D can move independently. It decides what the rigger can do: poor separation means missing features, not just extra work.

## Cut for the four layers of the rig

A rig is built in [four layers](/live2d/#the-four-layers-of-a-rig), and the art has to serve each one:

| Rig layer | Parts | What the art needs |
|-----------|-------|--------------------|
| **1. Tracked movement** | Eyes, brows, mouth, face, ears | The most care. Every blink, word and turn shows these, so cut them cleanly and draw what's hidden |
| **2. Secondary movement** | Neck, torso, arms, hands | Full joints and a tall neck, so nothing gaps when the body moves |
| **3. Physics** | Hair, chest, clothing, accessories | Every clump or panel that should swing on its own layer, drawn in full |
| **4. Toggles** | Expressions, outfits, props | One folder each, with complete art underneath |

**Get the face right first.** If the eyes and mouth are cut badly, the rigger can't fix it, and the tracked movement everything else builds on will never look good.

{{< hub "art-prep" >}}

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

## Drawing, then exporting

**Keep it mirrored until the end.** While you draw, keep symmetrical parts (eyes, brows, ears, hands, both sides of the outfit) as mirrored copies of one side. Every change then lands on both sides at once and the model stays balanced. Only break the symmetry, and add one-sided details like moles, a side part or different eye colours, once the art is finished. The [mirror scripts](/live2d/live2d-utils/#symmetry) keep linked parts in sync for you.

**When the art is finished, export a new version** for Live2D. Keep the working file as it is, with its clipping layers, styles and notes, and save a separate import file:

1. Save a copy: `name_separation.psd` → `name_import.psd` (version later ones as `name_import_t01.psd`).
2. **Bake down layer styles.** Rasterize effects (Photoshop: Layer → Rasterize → Layer Style) and merge clipping layers and masks into their parts.
3. **Bake down layer names.** Rename everything to its final name, remove notes and temporary names, and check that every name is unique. See [Live2D naming](/live2d/#naming).
4. Import that file into Cubism.

When the art changes later, edit the working file and export a fresh import file. Never paint into the import file.

## Layer rules

- **Groups become Parts, layers become ArtMeshes.** Nest groups for nested parts.
- **One moving part, one layer.** Cubism can't split a merged layer.
- **Merge each part to one flat layer before import.** Cubism can't import clipping masks or effects. Import a baked copy, never your working file: see [Drawing, then exporting](#drawing-then-exporting).
- **Unique names.** Duplicate names can silently delete layers.
- **Hidden layers still import.** Delete what you don't want.
- **Blend modes:** only Normal, Add (highlights, glow) and Multiply (shadows) work. Swap Screen, Overlay and others for these or merge them in. Layer masks must be merged. Opacity is kept and can be animated.
- **No canvas-sized clipping layers.** Trim or merge them.

## Naming

No spaces, never `Layer 1`, and always include the side. Name the part first and put the side and type at the end: `Forearm_L`, `Hair_Front_Center`, `Eye_L_Ln`. Common suffixes are `_L`/`_R`, `_HL` (highlight), `_Ln` (line), `_Msk` (mask) and `_Fx` (effect). The full list, including deformer names, is in [Live2D naming](/live2d/#naming).

## Folder structure

Group by body part, then side, then depth (front layers higher):

```
[Toggle_*]          one folder per toggle, at the top
[Head]
  [Hair_Front]      Hair_Front_L, Hair_Front_Center, Hair_Front_R
  [Hair_Side]       Hair_Side_L, Hair_Side_R
  Brow_L, Brow_R
  [Eye_L]           Eye_L_HL, Lash_Upper_L, Pupil_L, Iris_L, EyeWhite_L
  [Eye_R]
  Nose
  [Mouth]           Lip_Upper_Ln, Lip_Lower_Ln, Teeth_Upper, Teeth_Lower, Tongue, Mouth_Interior
  [Face]            Cheek_L, Cheek_R, Face_Ln, FaceBase, Ear_L, Ear_R
[Arm_L]             Hand_L, Arm_Lower_L, Arm_Upper_L
[Torso]             Outfit, Chest_L, Chest_R, Torso, Neck, Torso_Back
[Arm_R]
[Legs]              Skirt, Leg_L, Leg_R
[Back]              Hair_Back_1, Hair_Back_2, Hair_Back_Base, Tail, Wing_L, Wing_R
```

Each part page has a detailed example.

Gap-filling layers go in their own group below the main parts (see [Back-face Fill](/live2d/backface-fill/)).

## Common file mistakes

Part-specific mistakes are on each part page.

| Mistake | Result |
|---------|--------|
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
