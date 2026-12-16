---
title: "live2d-utils Scripts"
seoTitle: "live2d-utils: Photoshop Scripts for Live2D, Explained"
description: "How to install and use every script in retorillo's live2d-utils: preprocess naming markers, L/R splitting, mirroring, palettes, fills and layer clean-up for Live2D PSDs."
weight: 311
---
[retorillo/live2d-utils](https://github.com/retorillo/live2d-utils) is a free (MIT) set of Photoshop scripts for preparing Live2D PSDs. You control most of them by **writing instructions in layer names**, so one script run can merge, split, rename and recolour a whole model. The official Live2D scripts are on [Photoshop Scripts](/live2d/photoshop-scripts/).

The repo is marked "work in progress" and hasn't been updated since 2020. The scripts still use standard Photoshop scripting, but test on a copy first.

## Install and run

1. Download the repo (Code → Download ZIP) and unzip it somewhere permanent. Keep all files together: every script loads `lib.jsx` from the same folder, and the `addlayer` scripts load `../lib.jsx`.
2. In Photoshop: **File → Scripts → Browse…** and pick a script.
3. Set **Edit → Preferences → Units & Rulers** to **Pixels**. The split script stops with an error otherwise.

Most scripts run as a **single history step**, so one Ctrl+Z undoes the whole run. To run a script often, record it into an Action and give the action a shortcut key.

**Instructions** go after a `#` in the layer name: `face #fill(skin)`, `Brow_L #mirror(brow)`. Several can share one name: `eye #lname(L) #rname(R)`.

## The main pass: preprocess.jsx

Turns your working PSD into an import-ready one. It **duplicates the document** (named `…-preprocessed`) and works on the copy, so your original is untouched.

What it does by default:

- Deletes hidden layers, the Background layer, empty groups and any layer whose name starts with `#`
- Merges each group that has no sub-groups into one layer, clipping masks included
- Keeps groups that contain sub-groups, and processes inside them
- Applies layer masks
- Cleans names: everything after the first space or `#` is removed, and dots become `_` (Cubism can fail on dots)

Change that per layer with a **prefix** on the name. Prefixes can be combined (`?:eye`).

| Prefix | Effect |
|--------|--------|
| `#` | Delete this layer or group, even if visible. Use it for notes, guides and sketches. |
| `?` | Output it even if hidden |
| `*` | Never merge this group; its children are output separately |
| `@` | Merge this group even if it has sub-groups |
| `-` | If the group isn't merged, release its children into the parent group |
| `!` | Delete its layer and vector masks before merging |
| `:` | Split into left and right halves (see below) |

**Auto-prefix:** end a group name with `-*` and its children get the group name in front:

```
hair-*            →  hair
├── front         →  hair_front
├── side          →  hair_side
└── back-*        →  hair_back
    └── tip       →  hair_back_tip
```

When it finishes, it reports how many layers were output. Run the official **Live2D_Cleaning** script afterwards to remove pixel dust.

## Splitting left and right

Put `:` in front of a layer or group (`:eye`) and run `preprocess.jsx`, or select one layer and run **split.jsx**. Both cut at the canvas centre and output two layers, `eye_L` and `eye_R`. `_L` is the half on the right of the canvas: the character's own left.

- `#splitorigin(1520)` cuts at x = 1520 px instead of the centre. Use it when the face isn't centred.
- `#lname(Left)` / `#rname(Right)` change the suffixes.
- These can go on the layer or any group above it.

## Symmetry

**l2r.jsx** rebuilds the right half of the canvas as a mirror of the left half. It works on the selected layer, or on every layer in the selected group, and keeps the layer structure. Layers starting with `#` are skipped. It doesn't support masks, so apply them first.

**mirror.jsx** links matching parts. Tag them with the same id, e.g. `Shoulder_L #mirror(shoulder)` and `Shoulder_R #mirror(shoulder)`. Select the one you edited and run the script: every other layer or group with that id (of the same type) is **replaced** with a flipped copy of it, keeping the target's names and clipping layers. The content must sit fully inside the canvas.

Don't mirror asymmetric details: moles, different eye colours, side-swept hair.

## Colour palettes and fills

These scripts work together to recolour flat-colour parts in one click. Tag every flat layer with a colour id: `face #fill(skin)`, `shirt #fill(cloth)`.

| Script | Select first | What it does |
|--------|--------------|--------------|
| **fill.jsx** | A layer with `#fill(id)` | Recolours every layer with the same id to your **foreground colour**, keeping their shapes |
| **mkpalette.jsx** | A layer with `#fill(id)`, foreground colour set | Adds a swatch for that id in a `# palette` group (created if missing), or updates the swatch if it exists |
| **pickcolor.jsx** | A layer with `#fill(id)` | Sets the foreground colour to that id's palette swatch |
| **fillall.jsx** | Any layer next to the `# palette` group | Recolours **every** `#fill` layer from the palette. Slow on big files, and it lists ids with no swatch. |

Workflow: tag your layers, build swatches with **mkpalette**, then change a swatch and run **fillall** to try a new colour scheme across the whole model. Because the palette group starts with `#`, `preprocess.jsx` deletes it from the output.

Ids can have variants after a dash: `skin`, `skin-shadow-A`. Swatches are grouped in the palette by the part before the dash.

### addlayer: shading layers

The scripts in the `addlayer` folder create a new layer clipped to the selected one, named with a matching fill id, and pick its palette colour for you to paint with. Select `face #fill(skin)` and run `soft-shadow-A.jsx` to get `soft #fill(skin-shadow-A)`.

| Script | Creates |
|--------|---------|
| `soft-shadow-A/B`, `hard-shadow-A/B` | Shadow layers, soft or hard, two tones |
| `soft-reflect-A/B`, `hard-reflect-A/B` | Highlight layers |
| `skybox` | A `skybox` colour layer |
| `bleeding` | A layer in the base colour, for bleed and [underfill](/live2d/backface-fill/) |

On a parent group, `#addlayer(base=skin)` sets the id to use, and `#addlayer(grouped=false)` creates normal layers instead of clipped ones. You can combine them: `#addlayer(base=skin, grouped=false)`.

### superfill.jsx

Builds a flat fill under line art. Select the line layer, make a selection of the area to fill (lasso around the part), and run it. It fills the selection plus the line pixels themselves on a new layer, places it under the lines, and puts both in a group named after the layer. If the line layer is tagged `#fill(hair-line)`, the fill gets the `hair` palette colour; otherwise it uses your foreground colour.

### applyEffects.jsx

Bakes shared effects into every part. Make the **top** group of the document a group named `effects` and put effect layers in it (a colour overlay, a gradient, a texture). Running the script clips a copy of each visible effect layer onto every layer in the document, merges it in, and hides the originals.

## Layer clean-up

| Script | What it does |
|--------|-------------|
| **visibleonly.jsx** | Deletes every hidden layer and group |
| **selectonly.jsx** | Deletes everything except the selected layers |
| **clear.jsx** | Deletes the current selection's pixels from every visible layer at once |
| **unwrap.jsx** | Removes all groups and puts every layer at the top level, then reports how many |
| **deepcut.jsx** | Select a group and make a selection, then run it: the selected area moves to a new group, `name (deepcut)`, and is deleted from the original. Cuts a part out of a whole stack of layers at once. |
| **dup.jsx** | Makes a clean duplicate of the document. Can fix a PSD that Cubism refuses to load. `preprocess.jsx` already does this. |
| **union.jsx** | Copies the layers of **all open documents** into one new document, without merging. Useful for assembling patches. |
| **replace.jsx** | Name a group `#replace(old, new)`, select it and run: renames every layer inside, replacing the first `old` with `new` |
| **autonr.jsx** | Select a group: numbers its children (top gets the highest number). `#autonr(prefix=hair)` on the group gives `hair1`, `hair2`…, `#autonr(shift=10)` starts later, and `#autonr(skip)` on a child leaves it alone. |

## Viewing and adjustments

**isolate.jsx** hides everything except the selected layer and its parent groups (layers starting with `#` are left alone), like Blender's local view. **unisolate.jsx** restores the previous visibility. It also saves `PRE_ISOLATION` and `POST_ISOLATION` in the **Layer Comps** panel so you can switch back and forth.

**level.jsx** and **exposure.jsx** apply an adjustment to every layer in a group, for matching the brightness of parts drawn separately:

- `#level(0, 1.00, 255, 0, 255)`: input black, gamma, input white, output black, output white, as in Levels (Ctrl+L)
- `#exposure(0.00, 0.0000, 1.00)`: exposure, offset, gamma, as in Image → Adjustments → Exposure

Put the instruction on a **group** and run the script with it selected. `level.jsx` fails when run on a single layer because of a typo in the script, so wrap the layer in a group.

## fastdeploy.jsx

Prepares line art for flat colouring. Select your line layers and run it: they're grouped into `fast-deploy`, each one gets its own group with the original name, the layer is renamed `name-line` and given a red label. Pair it with **superfill** to add the fills.
