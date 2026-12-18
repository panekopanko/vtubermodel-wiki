---
title: "ARKit 52 Blendshapes"
seoTitle: "ARKit 52 Blendshapes: Live2D Face Tracking Reference"
description: "Complete ARKit 52 blendshape reference for Live2D: all face tracking targets with FACS muscle anatomy and Live2D parameter mapping."
weight: 380
---
An iPhone's TrueDepth camera outputs 52 facial blendshapes, each from 0.0 (neutral) to 1.0 (full). Each maps to FACS action units and specific muscles. Source: [ARKit 52 Facial Blendshapes](https://miniface.org/) by Pooya Moradi M. and Melinda Ozel. Open it next to this page while rigging: every shape has muscle anatomy and multi-angle reference videos, which show the movement far better than a table.

## Brows (5)

| Blendshape | FACS | Muscles | What it does |
|------------|------|---------|-------------|
| `browDownLeft` / `Right` | AU4 | Corrugator, depressor supercilii, procerus | Lowers and knits the brow |
| `browInnerUp` | AU1 | Frontalis (medial) | Raises both inner corners (worried, sad) |
| `browOuterUpLeft` / `Right` | AU2 | Frontalis (lateral) | Raises the outer brow |

## Eyes (14, 7 per side)

| Blendshape | FACS | Muscles | What it does |
|------------|------|---------|-------------|
| `eyeBlink` L/R | AU43/45 | Levator palpebrae relaxes, orbicularis oculi | Closes the lid (AU45 blink, AU43 held) |
| `eyeLookDown` L/R | M64 | Inferior rectus, superior oblique | Iris down |
| `eyeLookUp` L/R | M63 | Superior rectus, inferior oblique | Iris up |
| `eyeLookIn` L/R | M61/62 | Medial rectus | Iris toward the nose |
| `eyeLookOut` L/R | M61/62 | Lateral rectus | Iris away from the nose |
| `eyeSquint` L/R | AU7 | Orbicularis oculi (palpebral) | Lower lid rises, narrowing the eye |
| `eyeWide` L/R | AU5 | Levator palpebrae | Upper lid rises (surprise) |

In/Out are relative to each eye: looking right fires `eyeLookInLeft` and `eyeLookOutRight`.

## Jaw (4)

| Blendshape | FACS | Muscles | What it does |
|------------|------|---------|-------------|
| `jawOpen` | AU26/27 | Masseter, temporalis, pterygoids | AU26 moderate drop, AU27 wide stretch |
| `jawForward` | AD29 | Pterygoids, masseter | Juts the jaw forward |
| `jawLeft` / `Right` | AD30 | Pterygoids, temporalis | Shifts the jaw sideways |

## Mouth (23)

| Blendshape | FACS | Muscles | What it does |
|------------|------|---------|-------------|
| `mouthClose` | AU8 | Orbicularis oris | Lips together regardless of jaw (M, B, P) |
| `mouthFunnel` | AU22 | Orbicularis oris | Lips forward in an open O |
| `mouthPucker` | AU18 | Incisivus labii | Corners together, lips out (kiss, whistle) |
| `mouthLeft` / `Right` | | Asymmetric | Whole mouth shifts sideways |
| `mouthSmile` L/R | AU12 | Zygomaticus major | Corner pulls up and back |
| `mouthFrown` L/R | AU15 | Depressor anguli oris | Corner pulls down |
| `mouthDimple` L/R | AU14 | Buccinator | Corner pulls back against the teeth |
| `mouthStretch` L/R | AU20 | Risorius | Corner stretches out flat |
| `mouthRollUpper` / `Lower` | AU28 | Orbicularis oris | Lip rolls in over the teeth |
| `mouthShrugUpper` / `Lower` | AU17 | Mentalis | Lip pushes up and out |
| `mouthPress` L/R | AU24 | Orbicularis oris | Lips press tight |
| `mouthLowerDown` L/R | AU16 | Depressor labii inferioris | Lower lip pulls down |
| `mouthUpperUp` L/R | AU10 | Levator labii superioris | Upper lip raises |

## Cheeks, nose, tongue (6)

| Blendshape | FACS | Muscles | What it does |
|------------|------|---------|-------------|
| `cheekPuff` | AD34 | Buccinator, orbicularis oris | Both cheeks inflate |
| `cheekSquint` L/R | AU6 | Orbicularis oculi (orbital) | Cheek rises, squeezing the eye corner (real smile) |
| `noseSneer` L/R | AU9 | Levator labii alaeque nasi | Nostril flares and lifts |
| `tongueOut` | | | Tongue sticks out |

## Using them in Live2D

The mouth needs splitting first: see [Separation for PerfectSync](/live2d/vbridger-art-separation/). Name params like `ParamARKitEyeBlinkLeft`, `ParamARKitMouthSmileLeft`, or let [VBridger](/live2d/vbridger/) remap ARKit into standard `Param` names.

Values can briefly pass 1.0 on fast movement, so clamp in Cubism if needed. Opposing shapes can combine: `jawOpen` with `mouthClose` gives a dropped jaw with closed lips.

Other software calls blendshapes Shape Keys (Blender), Blend Shapes (Maya, Houdini), Morph Targets (3ds Max) or PoseMorph (Cinema 4D).
