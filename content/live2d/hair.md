---
title: "Hair"
seoTitle: "Live2D Hair Rigging: Art, Deformers, Head Turns and Physics"
description: "Rigging hair in Live2D: separating the art, deformer hierarchy from head to strand tip, head-turn parallax, physics per hair type, plus the best study file and tutorial."
weight: 365
---
Hair sells a Live2D model more than almost anything else: it moves with every head turn and keeps moving after you stop. Rig it after the face and before the body (see [Order of work](/live2d/#work-order)): **hair XY first, then hair physics, then accessories**.

## The art

Hair can only move the way it was cut. The essentials (example layers on [Art: Hair](/live2d/art/hair/)):

- **Front, side and back** in separate groups, and **every clump that should move differently** on its own layer. Long hair needs 6–12 layers.
- **Draw every strand in full**, even where another strand covers it, or gaps open when they swing apart.
- **A hairline ("buzzcut") layer** over the head, so turns never show a bald spot.
- **Highlights and hard shadows on their own layers**, drawn in full, so they can slide for parallax.

## Deformer structure

Each hair group follows the head first, then each strand swings on its own physics:

```
Head_XYZ                     head turns (Angle X/Y/Z)
└── Hair_Front_XY            the whole front hair follows the head
    ├── Hair_Front_L_PH      physics for one strand
    │   └── segments root → tip
    └── Hair_Front_R_PH
```

- **Roots stay pinned.** Movement grows towards the tip, so the strand bends instead of sliding.
- **More segments, more wave.** A short bang needs one or two; long hair needs several, each driven by the next physics output (X1 at the root, X2, X3 further down).
- **Warp deformers or the deform path.** Chains of warp deformers give the most control. Cubism 5's **deform path** tool is faster for long, rope-like strands. The video below compares both.

## Head turns

Hair sits at different depths around the head, so give it **parallax** on Angle X and Y:

- **Front hair** moves further than the face when the head turns, because it's closest to the viewer.
- **Back hair** moves the opposite way, behind the head.
- **Side hair** compresses on the near side and spreads on the far side.
- Looking up and down, the fringe slides over the forehead and the back hair hangs from the crown.

Name each deformer so you can find it again: `_XY` for head-follow, `_PH` for physics. See [Naming](/live2d/#naming).

## Hair shadows

Hair casts shadows on the face, and each piece of hair needs its own shadow so it can move with that piece. Draw each one as a Multiply layer in the full shape of the hair that casts it (see [Art: Hair](/live2d/art/hair/)).

**Watch for doubled shadows.** Where two Multiply shadows overlap, they multiply twice and that spot goes darker than the rest. MosoUriya's tip shows how to fix it in three steps, so the shadows stay one even tone wherever they overlap.

{{< video id="84hgNEqI_l0" title="Live2D Tips 01: fixing overlapping Multiply shadows in three steps" author="MosoUriya妄想販售屋" authorUrl="https://www.youtube.com/@mosouriya" note="Chinese. Separate hair shadows without doubling up where they overlap" >}}

## Physics

Every hair group gets its own physics group with the head angles as inputs and one output per segment. General settings (pendulum, mobility, delay, influence root to tip) are on [Jiggle Physics](/live2d/physics/#settings).

### One physics group per axis

A clean way to organise hair physics is to give **every axis its own physics group**, instead of one group per hair piece that does everything:

| Hair | Physics groups |
|------|----------------|
| **Front** | Front hair X, Front hair Y, Front hair Z |
| **Side** | Side hair X, Side hair Y, Side hair Z |
| **Back** | Back hair X, Back hair Y, Back hair Z, Back hair S |

**X** is left/right sway, **Y** is up/down bounce, **Z** is depth, and **S** is how the back hair spreads and compresses. Each group gets only the inputs that suit its axis, for example head and body X for the X group, and head and body Y for the Y group. Because the axes are separate, you can tune the sway without touching the bounce, and find any setting by name.

{{< video id="QtvzIUHGEOo" title="Hair physics: Live2D tutorial" author="sanvo" authorUrl="https://www.youtube.com/@sanvobun" note="Separates each axis of the hair into its own physics group" >}}

### Front hair parameters

- **HairFront X1–X4:** Left/right sway. Simple bangs need X1–X2; layered fronts use up to X4.
- **HairFront Y1–Y3:** Vertical movement, up/down bounce. Y1 is the base bounce (driven by BodyAngleY), Y2–Y3 add secondary wave through the length. Short bangs usually stop at Y2.
- **HairFront Z1–Z2:** Depth/forward-back motion. Z1 handles the main perspective shift on AngleY, Z2 gives secondary depth for longer front pieces.

### Side hair parameters

- **HairSide X1–X3:** Left/right sway per side chunk. X1 is the cheek-framing strand, X2–X3 are additional layers if the side hair has multiple tiers.
- **HairSide Y1–Y2:** Up/down bounce. Y1 covers the main side strand movement, Y2 adds a secondary wave for longer side pieces that hang past the shoulder.
- **HairSide Z1–Z2:** Depth shift. Z1 handles the forward lean, Z2 gives separation between multiple side layers on AngleX rotation.

### Back hair parameters

- **HairBack X1–X3 (up to X5):** Left/right sway across the back. Short hair: X1–X3. Long hair with multiple layers or twintails: up to X5. Each param covers a horizontal section of the back.
- **HairBack Y1–Y2 (up to Y3):** Vertical bounce. Short/medium hair: Y1–Y2. Long hair that hangs to the waist or lower: add Y3 for the trailing end movement.
- **HairBack Z1:** Single depth param for the back, handles forward lean. Long hair may need Z1 only; the X/Y params carry most of the motion.
- **HairBack S1–S2:** Scale/spread params: controls how the back hair fans out or compresses. S1 handles the overall spread on AngleX, S2 adds secondary compression for thick layered back hair.

### Template settings

Starting points to copy into Cubism, explained on [Jiggle Physics](/live2d/physics/#template-settings).

{{< physics-presets only="hair-front,hair-side,hair-back" >}}

### By hair type

Match the movement to the hair:

| Hair | Feel | Setup |
|------|------|-------|
| Short bangs | Stiff, small flick | 1–2 segments, small range, short delay |
| Side hair | Sways, settles quickly | 2–3 segments, medium range |
| Long back hair | Heavy, follows late | 3–5 segments, more delay, wider range |
| Loose strands, ahoge, twintails | Bouncy, keeps moving | Lighter, springier, can overshoot |

- **Front and back must agree.** Different delays between them look broken on head turns.
- **Test in VTube Studio** with real tracking: hair that looks good in the editor can be far too floaty at 60 fps.
- **Go further** with [augmented physics](/live2d/augmented-physics/), which puts the whole head on physics so hair and head move as one.

## Learn more

**[Live2D Hair Physics Example Project & Tutorial](https://kuroama-cozy-forge.itch.io/live2d-hair-physics-example-project-tutorial)** by Kuroama / Cozy Forge ($60). The most thorough hair study file available: a full Cubism project (`.cmo3`) plus a tutorial video with English voiceover covering meshing, warp deformer hierarchy, rigging techniques and physics settings for two hair types. Made for intermediate to advanced riggers. It's for study only: don't copy parts of it into paid work.

{{< video id="F82kZizOVDo" title="Live2D Tips 03: hair physics in three simple steps" author="MosoUriya妄想販售屋" authorUrl="https://www.youtube.com/@mosouriya" note="Chinese. How many segments and parameters, warp deformers vs deform path, and four levels of sway" >}}
