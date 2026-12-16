---
title: "Face Parameters"
seoTitle: "Live2D Face Parameters: Eyes, Brows, Mouth"
description: "Live2D face parameter reference: eye open/close, blink, gaze, eyebrows, mouth shapes, jaw, cheeks, and tongue parameters."
weight: 340
---
## Eyes

| Parameter | Notes |
|-----------|-------|
| EYE OPEN L/R | 0 = closed, 1 = open. Keep L/R independent for winks |
| EYE SMILE L/R | Happy crescent, layered over open |
| EYE SURPRISED L/R | Wide open, often with a brow raise |
| EYE SQUINT L/R | Top lid partly closes |
| EYEBALL X / Y | Pupil movement; about ±1.0 looks natural |

Link the eyes with expression blends rather than locking them, so tracking can still move each eye on its own.

## Brows

| Parameter | Notes |
|-----------|-------|
| BROW L/R X | Horizontal shift |
| BROW L/R Y | Up/down, the main expression driver |
| BROW L/R FORM | Shape: flat, arched, angry |
| BROW L/R ANGLE | Tilt of the brow ends |
| BROW EMOTION | Combined emotion shape, layered on top |

Brows carry most of the emotion. Spend time on FORM and ANGLE.

## Mouth

| Parameter | Notes |
|-----------|-------|
| MOUTH FORM | -1 sad, 0 flat, 1 smile |
| MOUTH OPEN Y | Jaw drop for talking and singing |
| MOUTH OPEN X | Widen |
| MOUTH PUCKER | O shape, kiss, surprise |
| MOUTH WIDEN | Side stretch |
| CHEEK PUFF | Puffed cheeks |
| TONGUE OUT | Tongue visible |

For detailed lipsync (VBridger, ARKit), use a param per viseme instead of only OPEN Y: **AA** open wide, **EE** stretched, **OO** rounded, **CH/SH** slightly open with teeth, **FF/TH** lips touching.

**Jaw:** a separate jaw param lets the jaw drop independently of lip shape for phonemes. Keep its range small to avoid looking uncanny.

**Cheeks:** link cheek raise to EYE SMILE so the lower lid squishes naturally.

### Mouth opening: Japanese vs Western method

There are two ways to rig MOUTH OPEN Y. Pick one before the art is cut, because they need different parts.

| | Japanese method | Western method |
|--|-----------------|----------------|
| How it opens | Upward: the upper lip lifts, the chin stays put | Downward only: the mouth follows the jaw |
| What moves | Upper lip and mouth interior | Lower lip, jaw and chin (face outline) |
| Look | Anime, cute | More realistic |
| Art needs | Room above the mouth for the upper lip to rise | A separated chin/jaw line, and a neck that covers the gap when the jaw drops |

**Japanese method:** the mouth grows upward into the face while the jawline stays still. It's simpler to rig, works well with small anime mouths, and never breaks the face outline.

**Western method:** the lower lip is tied to the jaw, so opening the mouth drops the chin and stretches the lower face. It reads as more realistic and suits larger, expressive mouths, but needs more keyforms: the face outline, jaw and neck have to move together, and they must hold up across the head angles.

## By tracking app

{{< faceparams >}}
