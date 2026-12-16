---
title: "lilToon Shader"
description: "lilToon is the most popular toon shader for Unity-based VTuber models. It's the go-to choice for Warudo SDK models and VRChat avatars: better-featured…"
weight: 860
---
lilToon is the most popular toon shader for Unity-based VTuber models. It's the go-to choice for Warudo SDK models and VRChat avatars: better-featured than MToon, well-documented, and actively maintained.

See [lilToon GitHub](https://github.com/lilxyzw/lilToon).

---

## Why lilToon over MToon

| Feature | MToon 1.0 | lilToon |
|---------|----------|---------|
| Toon shading | Yes | Yes |
| Multiple shadow layers | 1 | Up to 3 |
| Rim lighting | Basic | Parametric + environment |
| Outline | Yes | Yes + per-vertex width |
| Fur / anisotropic | No | Yes |
| Dissolve / glitter effects | No | Yes |
| Tessellation | No | Optional |
| Performance optimisation | - | Baked option for Quest/low-end |
| VRM compatibility | Native | Requires Unity SDK |

MToon is spec-standard and works everywhere VRM is supported. lilToon requires Unity and the Warudo SDK (or VRChat): it's not part of the VRM spec. Use MToon if you need broad compatibility; use lilToon if you're building specifically for Warudo or VRChat.

---

## Installing lilToon

1. Download the latest `.unitypackage` from the [lilToon releases page](https://github.com/lilxyzw/lilToon/releases)
2. In your Unity project (Warudo SDK or VRChat SDK), drag the `.unitypackage` into the Project window
3. Import all assets
4. Materials using lilToon will appear as `lilToon` in the shader dropdown

---

## Core shader properties

### Main colour

| Property | Effect |
|----------|--------|
| Main texture | Base diffuse texture |
| Main colour | Tint multiplier on the texture |
| Hue shift | Per-material hue shift (useful for colour swap expressions) |
| Saturation / brightness | Adjustments on top of main colour |
| Alpha mask | Separate texture controlling transparency per-texel |

### Shadow layers

lilToon supports up to 3 shadow layers, each independently configured.

| Setting | Effect |
|---------|--------|
| Shadow colour | Colour in this shadow layer |
| Shadow border | Boundary position between lit and this shadow |
| Shadow blur | Hardness of the shadow edge (0 = hard, 1 = soft) |
| Shadow strength | How strongly this layer blends in |
| Shadow mask | Texture masking where shadow appears |
| Receive shadow | Whether this material receives cast shadows from other objects |

A typical VTuber material uses:
- **Shadow 1:** Skin shadow: a warm dark tone, hard edge
- **Shadow 2:** Deep shadow: cooler dark tone for concave areas and underside

### Rim lighting

| Setting | Effect |
|---------|--------|
| Rim colour | Rim highlight colour |
| Rim border | Controls rim width (Fresnel falloff) |
| Rim blur | Softness of the rim edge |
| Rim strength | Overall intensity |
| Environment rim | Tints the rim by environment lighting colour |
| Light direction override | Forces rim to appear from a specific direction |

### Outline

| Setting | Effect |
|---------|--------|
| Outline width | Base thickness |
| Outline width texture | Per-vertex width control: white = full width, black = no outline |
| Outline colour | Fixed colour or sampled from main texture |
| Outline colour mode | Fixed / main tex / main tex HSV / custom |
| Outline vertex offset | Pushes outline outward along vertex normals |

Per-vertex width texture is very powerful: use it to eliminate outlines on interior faces and fine-tune thickness on hair strands and eyelashes.

### Emission

| Setting | Effect |
|---------|--------|
| Emission colour | Self-luminous colour |
| Emission texture | Self-luminous texture map |
| Emission blink | Animated emission pulse: speed and range |
| Emission scroll | Scrolling emission (for effects) |
| Emission gradient | Colour gradient over UV space |

Emission in lilToon supports animated effects natively: blink/pulse is built in without needing a script.

### Matcap

lilToon supports two matcap layers:

| Setting | Effect |
|---------|--------|
| Matcap texture | Sphere map |
| Matcap colour | Tint |
| Matcap blending mode | Add, multiply, screen, normal |
| Matcap Z rotate cancel | Keeps matcap stable when the camera tilts |
| Matcap custom normal | Uses a separate normal map for matcap only |

Z rotate cancel is essential for VTuber models: without it, matcap gloss rotates with camera tilt and looks unnatural.

### Dissolve

Animated cut-away effect: the mesh dissolves from a noise texture.

| Setting | Effect |
|---------|--------|
| Dissolve type | Normal / UV / world position / vertex |
| Dissolve noise | Texture controlling dissolve pattern |
| Dissolve border | Animated value 0–1 driving dissolve progress |
| Dissolve border colour | Glowing edge colour at the dissolve boundary |

Used for summoning/dismissing effects, outfit swap transitions, and magic ability visuals.

### Glitter

Procedural sparkle effect rendered on top of the surface.

| Setting | Effect |
|---------|--------|
| Glitter colour | Sparkle colour |
| Glitter particle size | How large each sparkle is |
| Glitter speed | Animation speed |
| Glitter angle range | Angular visibility range: narrow = directional sparkle |

Common on holographic clothing and magical accessories.

---

## Performance: the Optimised/Baked shader

lilToon includes a baking tool that compiles all active features down to a minimal shader variant:

`lilToon > lilToon Optimiser > Optimise Shader`

This significantly reduces draw calls and shader complexity: important for VRChat performance ranks and Warudo CPU/GPU cost. Bake before upload/export.

The baked variant only includes the features used by that specific material. Unused features add zero cost.

---

## Material setup by part

| Part | Shadow layers | Outline | Rim | Notes |
|------|--------------|---------|-----|-------|
| Skin | 2 (warm + cool) | Thin | Subtle | Warm shadow 1, cool shadow 2 |
| Hair | 1–2 | Medium | Medium | Matcap for gloss, per-vertex outline width |
| Eyes | 0–1 | None | None | Emission for highlights, matcap for iris |
| Clothing | 1–2 | Medium | Varies | Depends on fabric type |
| Metal | 0 | None or thin | Strong | Matcap reflection, anisotropic optional |
| Eyelashes | 0 | None | None | Alpha blend or mask |
