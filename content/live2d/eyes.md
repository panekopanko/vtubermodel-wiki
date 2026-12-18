---
title: "Eyes & Brows"
seoTitle: "Live2D Eye and Brow Rigging: Blinks, Gaze, Expressions"
description: "Rigging eyes and brows in Live2D: blink, smile and surprised shapes, gaze, brow form and angle, and the art they need."
weight: 330
---
The eyes are rigged first: they're the part viewers look at most, and everything else on the face is judged against them. See [Order of work](/live2d/#work-order).

**The art:** keep both eyes separate so they can wink. Lashes, highlights, iris and pupil can be split further, and separate highlights can jiggle on blinks. Brows can sit above or below the hair. Example layers: [Art: Eyes & Brows](/live2d/art/eyes/).

## Eyes

| Parameter | Notes |
|-----------|-------|
| EYE OPEN L/R | 0 = closed, 1 = open. Keep L/R independent for winks |
| EYE SMILE L/R | Happy crescent, layered over open |
| EYE SURPRISED L/R | Wide open, often with a brow raise |
| EYE SQUINT L/R | Top lid partly closes |
| EYEBALL X / Y | Pupil movement; about ±1.0 looks natural |

- Link the eyes with expression blends rather than locking them, so tracking can still move each eye on its own.
- **Cheeks:** link cheek raise to EYE SMILE so the lower lid squishes naturally.
- **Eye physics:** the outer eye, lashes, highlights and pupils all get subtle secondary motion. See [Eye secondary physics](#eye-secondary-physics) below.

## Eye secondary physics

Small motion that follows the tracking makes the eyes look wet, soft and alive. Each effect is its own physics group (or a parameter link) on a small deformer, rigged after the eyes already blink and look around.

| Effect | Input | What moves |
|--------|-------|------------|
| **Outer eye follows the eyeball** | EYEBALL X / Y | The lids, lashes and eye outline shift slightly toward where the eye looks, like a real eyeball pushing under the lids |
| **Lash jiggle** | EYE OPEN L / R | The lashes overshoot and settle when the eye opens or closes |
| **Eye wobble** | Angle X / Y, EYEBALL X / Y, EYE OPEN | The iris wobbles and the highlights drift around, driven by a mix of inputs |
| **Pupil shrink** | Expression or EYE SURPRISED | The pupil shrinks when scared or shocked |
| **Smile pupils** | MOUTH FORM | The pupils grow slightly when you smile |
| **Mouth squish** | Mouth shrug, MOUTH X | The lower lids push up and the brows move (see [Mouth secondary motion](/live2d/mouth/#mouth-secondary-motion)) |

**Outer eye:** put the whole eye (lids, lashes, white) in a warp deformer, e.g. `Eye_L_XY2`, and move it a few pixels toward each eyeball direction. Driving it through physics instead of keyforms adds a little lag, which reads as softer.

**Lashes:** give the lashes their own deformer (`Lash_Upper_L_PH`) and a physics group with EYE OPEN as the input. Use a springy, short chain so they flick once on every blink and settle immediately.

**Wobble and highlights:** give each highlight its own deformer (`Eye_L_HL_PH`) and a physics group that mixes several inputs: head angle, eyeball movement and blinks. Use slightly different settings for each highlight, so they drift around on their own instead of moving rigidly with the pupil. A lighter version on the iris gives the wobble.

**Pupil shrink:** a `PupilScale` parameter that shrinks the pupil (and its highlight) toward a dot. Drive it from a "scared" expression, EYE SURPRISED, or an [Emotion Trigger](/live2d/vbridger-cat-ears/). A small physics bounce on it makes the shrink snap.

**Smile pupils:** the mouth can drive the eyes too. Link MOUTH FORM to the same `PupilScale` parameter in the other direction, so smiling makes the pupils a little bigger: happy eyes look softer and warmer. Use physics (MOUTH FORM in, `PupilScale` out) so the change eases in rather than snapping with every word. Keep it subtle and positive only: a frown shouldn't shrink the pupils, or they'll flicker while you talk.

**Template settings** for the highlights and lashes ([explained here](/live2d/physics/#template-settings)):

{{< physics-presets only="eye-highlight,lashes" >}}

Keep every range tiny. Eye physics should be felt, not seen, or the eyes look like they're vibrating. Settings in general: [Jiggle Physics](/live2d/physics/).

## Eye expressions

Expressions are parameters that blend on top of tracking. In VTube Studio, an expression sets them to a value with a fade, from a hotkey or automatically from your face ([Emotion Triggers](/live2d/vbridger-cat-ears/)).

| Expression | What changes |
|------------|--------------|
| **Happy** | EYE SMILE: lower lids rise into a crescent, cheeks lift |
| **Surprised** | EYE SURPRISED: wide open, smaller irises, brows up |
| **Smug / sleepy** | Upper lids half closed, brows relaxed |
| **Shocked / scared** | Pupils shrink to dots (see [pupil shrink](#eye-secondary-physics)), highlights shrink |
| **Hearts / stars** | Pupils swap to a shape layer |

**Don't lock blinking.** An expression should change the shape of the eye, not hold EYE OPEN at a fixed value, so tracking still blinks and winks on top of it.

## Common toggles

| Toggle | What it shows | Art needed |
|--------|---------------|------------|
| **Angry** | Shadowed eyes, lowered inner lids, angry brows, often an anger mark | A shadow layer over the eyes (Multiply), an angry brow shape, anger mark |
| **Sad** | Brows pulled up at the inside, droopy lids, extra shine | Sad brow shape, extra watery highlights |
| **Dead** | Empty eyes: pupils and highlights gone, dull iris, or X or spiral eyes | A dull iris layer, or the X / spiral shapes |
| **Tears** | Tears welling or streaming down the cheeks | Tear layers: welling along the lower lid, and streams. Animate them with a looping parameter or physics |

- **Each toggle is a parameter from 0 to 1** that fades the layers in, so it can be switched on with a hotkey or blended by an expression.
- **Build toggles on top of the tracked eyes,** never instead of them. Tears should follow the lower lid, and angry or sad eyes should still blink.
- **Combine them:** sad plus tears, angry plus shadow. Test every combination you plan to use on stream.

The art for each toggle goes in its own folder: see [Art: Eyes & Brows](/live2d/art/eyes/#toggle-layers).

## Brows

| Parameter | Notes |
|-----------|-------|
| BROW L/R X | Horizontal shift |
| BROW L/R Y | Up/down, the main expression driver |
| BROW L/R FORM | Shape: flat, arched, angry |
| BROW L/R ANGLE | Tilt of the brow ends |
| BROW EMOTION | Combined emotion shape, layered on top |

Brows carry most of the emotion. Spend time on FORM and ANGLE.

## Going further

- **ARKit / PerfectSync:** 14 separate eye shapes (look in, out, up, down, squint, wide per side). See [ARKit 52 Blendshapes](/live2d/arkit/) and [PerfectSync](/live2d/perfectsync/).
- **Expressions from your face:** [Emotion Triggers](/live2d/vbridger-cat-ears/) detect angry or sad brows and switch expressions automatically.
