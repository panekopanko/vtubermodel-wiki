---
title: "Poiyomi Toon Shader"
description: "Poiyomi is a feature-rich toon shader for Unity, extremely popular in VRChat and increasingly used in Warudo SDK models. It has more visual features than…"
weight: 870
---
Poiyomi is a feature-rich toon shader for Unity, extremely popular in VRChat and increasingly used in Warudo SDK models. It has more visual features than lilToon, more shader effects, more customisation per feature, at the cost of a steeper learning curve and larger shader file size.

Links: [Poiyomi website](https://www.poiyomi.com) · [Poiyomi GitHub](https://github.com/poiyomi/PoiyomiToonShader) · [Poiyomi Discord](https://discord.gg/poiyomi) (the most active help community)

---

## Poiyomi vs lilToon

| Feature | Poiyomi | lilToon |
|---------|---------|---------|
| Toon shading | Yes | Yes |
| Shadow layers | 2 + Multishadow | Up to 3 |
| Audio link | Yes: reacts to music | No |
| Decals | 10 layers | 4 layers |
| Outline | Yes, vertex-level control | Yes |
| Panosphere / skybox effects | Yes | No |
| Fur | Yes (Geometry shader) | Yes |
| Animate every property | Yes (shader keywords) | Yes |
| Learning curve | Steeper | Gentler |
| VRChat optimised | Yes | Yes |
| Warudo | Via SDK | Via SDK |
| Free tier | Yes (Poiyomi Toon free) | Yes (fully free) |
| Pro tier | Poiyomi Pro (paid) | N/A |

Choose Poiyomi if you want AudioLink reactive materials, heavy decal layering, or specific VFX features it supports that lilToon doesn't. Choose lilToon for simpler setups or if your workflow doesn't include those features.

---

## Installing Poiyomi

1. Download from [poiyomi.com](https://www.poiyomi.com) or GitHub releases
2. Import the `.unitypackage` into your Unity project
3. Poiyomi Pro (paid) adds additional features: check the website for the current feature comparison

---

## Core properties

### Base colour & texture

Largely the same as lilToon: main texture, main colour tint, hue shift. Poiyomi adds:

- **Alpha options:** More fine-grained control over alpha clipping, cutoff, and dithering
- **Stochastic sampling:** Anti-aliased texture sampling. Reduces texture shimmer at distance
- **Colour adjust:** Hue/saturation/brightness/contrast per channel

### Shading (shadows)

Poiyomi uses a ramp-based shadow system:

| Setting | Effect |
|---------|--------|
| Shadow ramp | A gradient texture defining the lit-to-shadow transition: replace the built-in ramp for custom shading style |
| Shadow sharpness | How hard the shadow boundary is |
| Shadow strength | Overall shadow intensity |
| Shadow offset | Moves the shadow boundary |
| Multishadow | Second independent shadow layer |

The **shadow ramp** is Poiyomi's most distinctive feature. You can draw any gradient, a warm-to-cool shadow, a peach skin shadow, a blue-tinted night shadow, and it becomes the material's entire shading model. Importing a custom ramp texture completely changes the character's lighting feel.

### Rim lighting

More options than lilToon:

- **Sharp rim:** Hard-edge Fresnel rim
- **Soft rim:** Blended Fresnel
- **Albedo tint:** Rim colour tinted by main texture
- **Environmental rim:** Picks up scene light colour
- **Rim mask:** Texture masking where rim appears

### AudioLink

AudioLink is a VRChat protocol where a speaker object in the scene sends audio frequency/amplitude data to shaders. Poiyomi has native AudioLink support.

AudioLink-driven properties:
- Emission pulsing to bass/mid/treble
- Hue shift cycling on beat
- UV scroll speed synced to music
- Glitter intensity on beat
- Dissolve driven by audio level

Requires an AudioLink-compatible speaker in the scene (VRChat worlds often have this). In Warudo, the Warudo AudioLink mod enables this.

### Decals

Poiyomi supports up to 10 independent decal layers. Each decal:

- Has its own UV position, scale, and rotation (all animatable)
- Can use screen-space, UV-space, or world-space projection
- Has its own blending mode (normal, add, multiply, screen)
- Can be toggled or animated independently

Use decals for: logos, tattoos, clothing details, animated overlay effects, damage textures, face markings.

### Outlines

Same basic feature set as lilToon. Poiyomi adds:

- **Outline hue shift**: shift the outline colour on a cycle
- **Outline AudioLink**: outline thickness/colour driven by audio
- **Screen-space outline**: consistent pixel width regardless of distance

### Matcap

Two matcap channels, same as lilToon. Poiyomi adds a **custom normal** for matcap: a separate normal map that affects only the matcap shading, not the base lighting. Useful for adding gloss directionality without affecting toon shadow boundaries.

### Glitter / sparkle

Similar to lilToon's glitter but with AudioLink integration: sparkle rate and intensity can react to music.

### Panosphere

Poiyomi can render a 360° equirectangular texture as the background seen "through" or "behind" the material. Used for eye effects (an iris that looks like a galaxy), holographic surfaces, and stylised reflections.

---

## Locking shaders

Poiyomi has a **Lock** system: before uploading a VRChat avatar or exporting a Warudo model, you lock the shader. This:

1. Compiles only the features currently in use: strips everything else
2. Generates a variant-specific shader: significantly faster to load
3. Prevents editing (unlock to change settings)

Always lock before final export. An unlocked Poiyomi material has a very long compile time and high draw call cost.

`Poiyomi > Lock All Unlocked Materials` in the Unity menu bar.

---

## Animating properties

Every property in Poiyomi can be animated via Unity's Animator system. This is the basis for:
- Outfit toggles (change material colour)
- Expression-driven blush/eye effects
- AudioLink-reactive shader swaps
- Dissolve animations triggered by avatar triggers

To animate a property: enter Animation Record mode in Unity, change the property, exit record mode. Unity bakes it as a keyframe. In VRChat this is driven by the Avatar 3.0 Animator; in Warudo it's driven by blueprint actions.

---

## Common material setup

| Part | Ramp | Rim | Outline | Notes |
|------|------|-----|---------|-------|
| Skin | Warm to peach shadow | Subtle soft | Thin | Custom ramp for skin tone |
| Hair | Warm shadow 1, cool shadow 2 | Medium | Medium | Matcap gloss, AudioLink optional |
| Eyes | - | - | None | Panosphere for iris, emission, matcap |
| Clothing | Matches fabric type | Depends | Medium | Decals for logos/detail |
| Metal | Near-flat | Strong sharp | None | Matcap, custom normal |
