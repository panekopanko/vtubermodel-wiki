---
title: "Augmented Physics"
seoTitle: "Augmented Physics: Live2D Rigging Technique"
description: "Augmented physics for Live2D: rig all deformations on physics-driven Phy params instead of raw Angle/Body params for unified spring motion."
weight: 370
---
Augmented physics puts every deformation on physics-driven parameters instead of the raw inputs. Angle, Body and Pos params only feed the physics; nothing is rigged on them directly. Every motion then gets the physics engine's spring and lag for free.

## The mapping

Each input gets a paired physics output in the Cubism physics editor:

| Input (tracking) | Rigged on |
|------------------|-----------|
| `Angle X` / `Y` / `Z` | `Phy X` / `Y` / `Z` |
| `Body Rot X` / `Y` / `Z` | `Phy Body X` / `Y` / `Z` |
| `Pos X` / `Y` / `Z` | `Phy Pos X` / `Y` / `Z` |

![Angle X → Phy X](/live2dgifs/headx.webp) ![Angle Y → Phy Y](/live2dgifs/heady.webp) ![Angle Z → Phy Z](/live2dgifs/headz.webp)

![Body Rot X → Phy Body X](/live2dgifs/bodyx.webp)

## Why

In a standard rig you rig the head on Angle X and then bolt on a separate physics chain for every piece of hair and accessory. With augmented physics, anything on `Phy X` already lags and springs, and hair, face, ears and accessories share the head's motion, so it all feels unified. To change the feel of the whole model you tune one chain.

| | Standard | Augmented |
|---|---|---|
| Rigged on | Angle / Body / Pos | Phy params |
| Physics | Added per part afterwards | One layer everything inherits |
| Tuning | Per chain | Once, globally |

## Head Smooth helpers

Some parts break if they lag: pupils, irises, the face outline. Rig those on **`Head Smooth X/Y/Z`**, physics params fed by Angle X/Y/Z with very high stiffness and near-instant reaction. They follow the head almost exactly but still go through the physics system.

**Rule:** rig motion on Phy params; use Head Smooth for anything that must stay locked to the head.

## Setup

1. Create a physics group for head rotation.
2. Input `Angle X`, output `Phy X`. Repeat for Y, Z, Body and Pos.
3. For Head Smooth, use the same inputs with very high stiffness and low reaction.
4. Lower stiffness for a soft, floaty model; raise it for snappy movement.
