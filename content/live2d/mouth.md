---
title: "Mouth"
seoTitle: "Live2D Mouth Rigging: Mouth Shapes, Visemes, Japanese vs Western"
description: "Rigging the mouth in Live2D: mouth form and open, visemes for lipsync, jaw, cheeks, and the Japanese vs Western opening methods."
weight: 335
---
The mouth is what viewers watch while you talk, so it needs to hold up for long stretches of speech. Test it by talking for a minute straight, like on stream (see [Checking the Model](/buying/checking-the-model/)).

**The art:** extend the skin past the outer edges of both lips so they cover the inner mouth when it opens. Separate the mouth interior, teeth and tongue. Example layers: [Art: Mouth](/live2d/art/mouth/).

## Parameters

| Parameter | Notes |
|-----------|-------|
| MOUTH FORM | -1 sad, 0 flat, 1 smile |
| MOUTH OPEN Y | Jaw drop for talking and singing |
| MOUTH OPEN X | Widen |
| MOUTH PUCKER | O shape, kiss, surprise |
| MOUTH WIDEN | Side stretch |
| CHEEK PUFF | Puffed cheeks |
| TONGUE OUT | Tongue visible |

- **Visemes:** for detailed lipsync (VBridger, ARKit), use a param per viseme instead of only OPEN Y: **AA** open wide, **EE** stretched, **OO** rounded, **CH/SH** slightly open with teeth, **FF/TH** lips touching.
- **Jaw:** a separate jaw param lets the jaw drop independently of lip shape for phonemes. Keep its range small to avoid looking uncanny.
- **Mouth secondary motion:** the lips, cheeks, eyes and brows react to the mouth. See [below](#mouth-secondary-motion).

## Mouth secondary motion

A real mouth pulls the whole face with it. Linking the face to the mouth is what stops a talking model from looking like a mouth pasted onto a still face. Rig these after the mouth shapes work.

| Effect | Input | What moves |
|--------|-------|------------|
| **Mouth jiggle** | MOUTH OPEN Y | The lips overshoot and settle when the mouth opens and closes |
| **Cheeks sink** | MOUTH OPEN Y / jaw | The cheeks sink in and flatten as the jaw drops |
| **Shrug puff** | Mouth shrug | The cheeks puff up and the lower lids push up, squishing the eyes |
| **Mouth sideways** | MOUTH X | The brows move down and up, and the skin under the eyes squishes |
| **Smile pupils** | MOUTH FORM | The pupils grow slightly (see [Eyes & Brows](/live2d/eyes/#eye-secondary-physics)) |

**Mouth jiggle:** put the mouth in its own deformer (`Mouth_PH`) and add a physics group with MOUTH OPEN Y as the input. Use a springy, short chain so the lips bounce once and settle, without wobbling through every word.

**Cheeks sink:** the jaw stretches the skin, so the cheeks lose their roundness. Keyform the cheeks and the face outline beside them inward and slightly flatter on MOUTH OPEN Y (or the jaw parameter on a [Western](#mouth-opening-japanese-vs-western-method) mouth). Soft blush stretches down with them.

**Shrug puff:** pushing the lips up (ARKit `mouthShrugUpper` / `mouthShrugLower`) bunches the face. Puff the cheeks out and up, and raise the lower lids a little so the eyes squish, the way a pout pushes into the eyes.

**Mouth sideways:** when the mouth pulls to one side, the face follows. On that side the brow moves down and the skin under the eye squishes up; the other brow lifts slightly. This turns a plain sideways mouth into a smirk.

**Template settings** for the mouth jiggle ([explained here](/live2d/physics/#template-settings)):

{{< physics-presets only="mouth" >}}

Drive these with parameter links or physics, not separate toggles, so they move together with tracking. Physics adds a little lag, which reads as softer. Keep the ranges small: the face should react, not dance. The cheeks and lower lids need their own layers: see [Art: Face & Head](/live2d/art/face/).

## Mouth opening: Japanese vs Western method

There are two ways to rig MOUTH OPEN Y. Pick one before the art is cut, because they need different parts.

| | Japanese method | Western method |
|--|-----------------|----------------|
| How it opens | Upward: the upper lip lifts, the chin stays put | Downward only: the mouth follows the jaw |
| What moves | Upper lip and mouth interior | Lower lip, jaw and chin (face outline) |
| Look | Anime, cute | More realistic |
| Art needs | Room above the mouth for the upper lip to rise | A separated chin/jaw line, and a neck that covers the gap when the jaw drops |

**Japanese method:** the mouth grows upward into the face while the jawline stays still. It's simpler to rig, works well with small anime mouths, and never breaks the face outline.

**Western method:** the lower lip is tied to the jaw, so opening the mouth drops the chin and stretches the lower face. It reads as more realistic and suits larger, expressive mouths, but needs more keyforms: the face outline, jaw and neck have to move together, and they must hold up across the head angles.

## Going further

- **VBridger and PerfectSync** give the mouth a dozen or more shapes (funnel, pucker, roll, shrug, press). See [VBridger](/live2d/vbridger/), [Separation for PerfectSync](/live2d/vbridger-art-separation/) and [PerfectSync](/live2d/perfectsync/).
