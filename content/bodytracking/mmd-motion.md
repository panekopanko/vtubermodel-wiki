---
title: "MMD Motion Data"
description: "MikuMikuDance (MMD) has accumulated a huge library of free motion data, dances, idle animations, poses, and choreography, over more than a decade. This…"
weight: 560
---
MikuMikuDance (MMD) has accumulated a huge library of free motion data, dances, idle animations, poses, and choreography, over more than a decade. This motion data can be used in Warudo and other VTuber tools to animate your avatar without full-body trackers.

---

## What MMD motion data is

MMD motion data is stored in `.vmd` files (Vocaloid Motion Data). A `.vmd` file records keyframed bone rotations and morph (blendshape) values over time, originally created for MMD's PMX avatar format.

With retargeting, this data can drive VRM avatars in real-time tools.

---

## Sources for MMD motion data

| Source | Notes |
|--------|-------|
| **Bowlroll** | Largest Japanese MMD content site. Most dance motions. Requires Japanese account |
| **Nicovideo** | Many motion creators post here with download links in description |
| **DeviantArt** | English-language MMD motion sharing |
| **Google Drive links** | Often shared directly by creators on Twitter/X |
| **GitHub repos** | Some motion packs are open-source |

Search: `MMD モーション DL` (DL = download) on Bowlroll or Nicovideo for Japanese content.

### Licensing

**Always check the readme included with motion data.** MMD creators typically include a `.txt` readme file with usage terms:

| Common restriction | What it means |
|-------------------|---------------|
| Credit required | Must mention the creator in video/stream description |
| No commercial use | Can't use for monetized content |
| No redistribution | Don't repost the files themselves |
| R-18 models only / not R-18 | Restrictions on avatar type |
| Credit model used | Must credit the original MMD model used in the demo |

Ignoring these terms is taken seriously in the MMD community.

---

## Using VMD motion in Warudo

Warudo supports `.vmd` motion files natively.

### Loading a VMD motion

1. Assets → Add Asset → **Animation** (or from Character properties)
2. Load the `.vmd` file
3. Assign to your character
4. Press play

### Retargeting

VMD motion was created for a specific MMD model's bone structure. Your VRM avatar has different proportions and bone names. Retargeting maps the MMD bone names to VRM bone names.

Warudo handles basic retargeting automatically: the standard humanoid bones (hips, spine, arms, legs) map correctly. Issues arise with:
- **Finger bones**: MMD models often have different finger bone hierarchies
- **Skirt/hair bones**: physics-driven in VRM, but keyframed in the VMD file
- **Face morphs**: VMD facial expressions use MMD morph names, not VRM expression names

### Face morph mapping

VMD files drive face morphs by name. Your VRM needs expressions with matching names, or you configure a mapping table:

Character → VMD Morph Mapping → assign each VMD morph name to the corresponding VRM expression.

Common mappings:
| VMD morph name | VRM expression |
|----------------|---------------|
| `あ` (a) | `aa` |
| `い` (i) | `ih` |
| `う` (u) | `ou` |
| `え` (e) | `ee` |
| `お` (o) | `oh` |
| `笑い` (smile) | `happy` |
| `困る` (troubled) | `sad` |
| `怒り` (angry) | `angry` |
| `まばたき` (blink) | `blink` |

### Blending motion with live tracking

You can blend a VMD motion with live face tracking:

- Set motion to control body only
- Keep face tracking controlling expressions independently
- Use Warudo Blueprint to fade motion in/out on keypress

```
[On Keystroke: F10]
    → [Play Animation: dance_motion.vmd, blend=0.8]
```

Blend value of 0.8 = 80% animation, 20% tracker input.

---

## Using VMD in VSeeFace

VSeeFace supports VMD playback via the **VMCAvatar** OSC protocol or through external tools.

Common workflow:
1. Use **VMagicMirror** or **MMD4VSeeFace** to play the VMD
2. Output pose via VMC Protocol to VSeeFace

---

## Camera motion data

VMD files can also contain camera motion: recorded camera positions, angles, and FOV over time. In MMD these are used for choreographed music videos.

In Warudo, camera VMD can be loaded on a Camera asset to reproduce the exact camera movement from the original MMD video: useful for recreating MMD-style dance renders with your VRM avatar.

---

## Converting BVH to VMD

BVH (Biovision Hierarchy) is another motion capture format used by tools like XRAnimator. To use BVH in Warudo as VMD:

1. Use **BVHacker** (free) or **Blender** with BVH import + VMD exporter
2. Adjust scale (BVH is often in cm, MMD/VMD in mm: needs 0.1 scale factor)
3. Export as VMD
4. Load in Warudo normally

---

## Building a motion library

Suggested categories for organizing downloaded motion files:

```
motions/
  dance/
    pop/
    hiphop/
    idol/
  idle/
  emotes/
  poses/
  camera/
```

Keep the original readme files alongside the VMD files: you'll need the credit/license info when streaming.
