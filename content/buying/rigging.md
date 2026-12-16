---
title: "Buying a Live2D Rig"
seoTitle: "Commissioning a Live2D Rig: What to Look For"
description: "How to commission a Live2D rig for your VTuber model: parameters, physics, PerfectSync, pricing, red flags and what to check at delivery."
weight: 200
---
Commissioning a Live2D rig. For vetting and where to find riggers, see [Good vs Bad Artists](/buying/good-vs-bad-artists/).

## Expressiveness beats beauty

Gorgeous art with poor separation and a lazy rig is an expensive PNGtuber. Viewers watch your face for hours, and one that doesn't react gets tiring. Prioritise:

1. **Range:** how many readable emotions the rig can show
2. **Natural movement:** physics and interpolation that feel alive
3. **Tracking:** a rig that uses your setup fully (PerfectSync, all 52 params)

An expressive rig on simpler art streams better than a stiff rig on great art.

## You have to perform

A rig is only as expressive as the person using it. Watch your VODs and notice where the model goes flat when you feel something.

- **Exaggerate.** What feels overdone in real life looks right on a 2D face.
- **Use your whole face:** nose scrunch, cheek puff, wide eyes.
- **Move.** Quick turns, nods and tilts bring a model to life more than anything in the rig.
- **Automate expressions** with [emotion triggers](/live2d/vbridger-cat-ears/) so they fire from your real face, not hotkeys you'll forget.

## What's included

| Standard rig | High-end rig adds |
|--------------|-------------------|
| Head X/Y/Z, blink, gaze, brows | PerfectSync (52 ARKit params) |
| Mouth open and form | Full lipsync visemes |
| Body sway | Breathing and idle animation |
| Hair and accessory physics | Outfit layers, hand and arm poses |
| Expressions on hotkeys | Depth enhancement on head turns |

## Judging a portfolio

Always watch rigs **in motion**: demo videos or streams, not screenshots.

- **Interpolation:** smooth between keyforms, no snapping.
- **Depth:** on a head turn, the near eye grows slightly and the far one shrinks, without the nose, hair or ears clipping. This is the clearest sign of skill.
- **Physics:** hair and accessories lag behind, settle without bouncing forever, and don't clip.
- **Expressions:** they stay on-model, and subtle ones (embarrassed, smug) still read.

**Red flags:** no motion demos, can't list the parameters they rig, very cheap and very fast, doesn't ask about your PSD, no TOS.

**Green flags:** several demo videos, mentions PerfectSync, physics tuning and depth, asks about your tracking setup, clients you can watch live, a clear delivery checklist.

## Questions to ask

- Which parameters do you rig (ask for a list)? Do you support PerfectSync?
- How many expressions are included?
- Do you test in VTube Studio before delivery?
- What's your revision policy?
- Do you need the original PSD?
- Have you rigged this style before (complex hair is harder)?

## Pricing

| Level | Estimate | What to expect |
|-------|---------|----------------|
| Entry | $100–300 | Basic params, light physics, simple expressions |
| Mid | $300–700 | Full standard set, good physics and range |
| High-end | $700–1,500+ | PerfectSync, depth, advanced physics, many expressions |

## What to give your rigger

A fully [separated PSD](/buying/art/), side or back head views, references for custom poses or outfits, and notes on each expression you want.

## Before accepting delivery

Go through [Checking the Model](/buying/checking-the-model/) on a live call: the talk test, mouth shapes, angles, neck, joints and clipping. Also make sure the model loads in VTube Studio without errors and that you get the `.moc3`, `.model3.json`, textures, `.physics3.json` and `.exp3.json` files.
