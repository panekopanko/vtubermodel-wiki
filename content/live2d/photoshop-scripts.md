---
title: "Live2D Photoshop Scripts"
description: "Photoshop scripts that speed up art separation and PSD preparation for Live2D Cubism."
weight: 310
---
Photoshop scripts that speed up separation and PSD prep for Live2D. PSD settings are on [Art Preparation](/live2d/art-separation/#psd-requirements). Convert to sRGB (Edit → Convert to Profile → sRGB IEC61966-2.1) **before** the final merge, or blend-mode layers may shift colour.

## Official scripts

Download from [live2d.com](https://www.live2d.com/en/cubism/download/ps-script/). Run them on your `_import.psd`, never your working file.

- **Live2D_Cleaning (v1.2)** removes pixel dust (stray fragments that create junk mesh points) and flags duplicate layer names. Keep the default 1–2 px threshold; higher can eat hair tips and lash points.
- **Live2D_Preprocess (v1.4)** applies layer masks, merges clipping chains, fixes group connections and deletes path data (which breaks imports from Photoshop CC 2019+).

## Material Separation plugin

An official panel (Window → Extensions → Live2D Material Separation).

- **Cut Out** moves a selection to its own layer. With **Fill Cut Out Area**, it fills the hole with a matching colour, which gives you an [underfill](/live2d/backface-fill/) for free: cut `Iris_L`, set the fill to the eye-white colour, and rename the fill `Iris_L_fill` below it. **Expand Cut Out Area** by 2–4 px hides the hard edge.
- **Transparency Fill** captures a region as a new layer, for overlapping parts. The selection must fit in 4 million pixels (e.g. 2000×2000).

## live2d-utils (community)

[retorillo/live2d-utils](https://github.com/retorillo/live2d-utils) is a free script set driven by instructions in layer names: one pass merges, splits L/R, mirrors and recolours parts. Every script is explained on [live2d-utils Scripts](/live2d/live2d-utils/).

## Splitting both eyes

Eyes need separate layers to wink. If both are on one layer, prefix the name with `:` (`:eye`) and run live2d-utils' `preprocess.jsx`, or run `split.jsx` on it, to get `eye_L` and `eye_R`. Add `#splitorigin(x)` if the face isn't centred. Without scripts: duplicate the layer and delete the opposite half of each copy. Split the pupils, highlights, lashes and lids too.

## Mirroring

Draw one side and let `l2r.jsx` or `mirror.jsx` build the other (see [Symmetry](/live2d/live2d-utils/#symmetry)). The flip is around the canvas centre, so check it against a centre guide. Don't mirror asymmetric details (moles, different eye colours), mouth corners or hair.

## Workflow

```
1. Work in name_separation.psd (mirrored, clipping and effects intact)
2. Art finished: duplicate to name_import.psd
3. visibleonly.jsx        remove hidden layers
4. Bake layer styles, merge each part to one layer, final names
5. Live2D_Cleaning.jsx    remove pixel dust
6. Live2D_Preprocess.jsx  apply masks, remove paths
7. Check: unique names, RGB 8-bit, sRGB
8. Import into Cubism
```
