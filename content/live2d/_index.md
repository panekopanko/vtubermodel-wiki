---
title: "Live2D Rigging"
seoTitle: "Live2D Rigging Guide: Rig a VTuber Model Part by Part"
description: "Live2D rigging guide: how a rig works, the order to rig it in, naming, then eyes, mouth, head turns, hair, body, chest, clothing and physics."
weight: 320
---
Rigging turns a layered drawing into a model that moves with your face. Prepare the PSD first: see [Art Preparation](/live2d/art-separation/).

## How a rig works

| Piece | What it is |
|-------|------------|
| **ArtMesh** | One layer of art, cut into a mesh of triangles that can bend |
| **Deformer** | A box (warp) or pivot (rotation) that moves the meshes inside it. Deformers nest: head, then face, then eye |
| **Parameter** | A slider, like Eye Open or Angle X. Each position of the slider stores a shape (a keyform) |
| **Physics** | Swinging chains that move parameters on their own, after tracking moves the head |

Tracking sets the parameters, the parameters move the deformers, and the deformers bend the art.

## The four layers of a rig

A rig is built in layers, and each one sits on top of the one before it:

| Layer | What moves | Pages |
|-------|-----------|-------|
| **1. Tracked movement** | Everything your face drives directly: head movement (Angle X/Y/Z) and tracked blendshapes (blinks, brows, mouth shapes, ARKit) | [Eyes & Brows](/live2d/eyes/), [Mouth](/live2d/mouth/), [Head Turns](/live2d/head-turns/) |
| **2. Secondary movement** | Motion that follows the tracking: body sway, breathing, shoulders, arms | [Body & Arms](/live2d/body/) |
| **3. Physics** | Things that swing and settle: hair, chest, ears, clothing, jiggle | [Jiggle Physics](/live2d/physics/), [Hair](/live2d/hair/), [Chest](/live2d/chest/), [Clothing](/live2d/clothing/) |
| **4. Toggles** | Things you switch on and off: expressions, outfits, props | [VTube Studio](/live2d/vtubestudio/) |

**Build from the right foundation.** Tracked movement is the foundation, and everything else is driven by it. If the tracked movement isn't good, you messed up, and no amount of physics or toggles will hide it: stiff head turns, a mouth that breaks mid-sentence or eyes that clip will show every second you're on stream. Get layer 1 right, test it with real tracking, and only then move on.

## Rig it part by part

Each part has its own page, listed in the order to rig them: the tracked face first, then the body, physics and toggles. Every parameter by tracking app is on [Parameter Reference](/live2d/parameters/).

{{< hub "live2d" >}}

## Order of work

### Before you start

1. **Import a template** if you have one, e.g. a model with parameters and physics settings already prepared.
2. **Import your PSD.**
3. **Check the import.** Every layer came in, every layer and folder is named, the folder structure survived, and nothing broke.

### Naming

Keep every name clear and consistent. You'll be searching through hundreds of parts.

**Art layers** end with what they are:

| Suffix | Meaning |
|--------|---------|
| `_L`, `_R` | Left or right |
| `_HL` | Highlight |
| `_Ln` | Line layer |
| `_Msk` | Mask layer |
| `_Fx` | Effect layer |
| `_BMsk` | Backface mask |
| `_fill` | Underfill behind a part, e.g. `Iris_L_fill` |

**Deformers** end with how they move:

| Suffix | Meaning |
|--------|---------|
| `_XY` | Moves on the X and Y axes |
| `_XYZ` | Moves on the X, Y and Z axes |
| `_3D` | 3D (angle) layer |
| `_PH` | Physics layer |
| `_eyeWide` (any parameter) | Deforms for that one parameter |

So `Eye_L_Ln` is the left eye's line art and `Hair_Front_PH` is the front hair's physics deformer.

**Let the Photoshop scripts name things for you** while cutting the art:

- **Sides:** live2d-utils' split scripts output `_L` and `_R` automatically, from the character's point of view. See [Splitting left and right](/live2d/live2d-utils/#splitting-left-and-right).
- **Underfills:** the official Material Separation panel's **Cut Out** can fill the hole behind a part. Name that layer with `_fill`. See [Photoshop Scripts](/live2d/photoshop-scripts/#material-separation-plugin).
- **Notes:** anything after `#` in a layer name (`Eye_L #fill(skin)`) is stripped by live2d-utils' `preprocess.jsx`, so script instructions never reach Cubism.
- **Unique names:** the official **Live2D_Cleaning** script flags duplicate names. Every layer needs its own name before import.

### Work order

Work from the **smallest parts to the largest**.

1. **Clean up:** names, folders, then apply masks and clipping groups.
2. **Art meshes and ARKit parameters,** in this order: [eyes, eyebrows](/live2d/eyes/), [mouth](/live2d/mouth/), nose, face, ears.
3. **[Face movement](/live2d/head-turns/):** XY corners on the main face deformer, then XY2 corners on specific parts, then Z.
4. **[Face physics](/live2d/physics/#small-face-physics):** physics layers (e.g. mouth physics), eye jiggle, ear jiggle. Then face toggles and expressions.
5. **Hair:** hair XY, hair physics, accessories. See [Hair](/live2d/hair/).
6. **[Body](/live2d/body/):** body movement, body toggles, animations, finishing touches.

### Tips

- **Export at every stage.** If something breaks later, you can test and roll back to a working version.
- **Run automesh on small groups at a time.** On big selections it sometimes misses parts.
