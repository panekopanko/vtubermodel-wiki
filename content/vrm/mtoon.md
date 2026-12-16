---
title: "MToon Material"
description: "MToon is VRM's toon shader: the material system that gives VTuber models their clean, cel-shaded anime look. It's built on top of glTF PBR materials but…"
weight: 680
---
MToon is VRM's toon shader: the material system that gives VTuber models their clean, cel-shaded anime look. It's built on top of glTF PBR materials but replaces the PBR lighting model with a custom toon shading model.

---

## MToon 0.x vs MToon 1.0

| | MToon 0.x (VRM 0.x) | MToon 1.0 (VRM 1.0) |
|--|---------------------|---------------------|
| glTF extension | Informal / VRM monolith | `VRMC_materials_mtoon-1.0` |
| Spec status | Informal | Formal |
| Outline | World space or screen space | Screen space only (1.0) |
| UV animation | Scroll + rotation | Scroll + rotation |
| MatCap | Yes | Yes |
| Rim lighting | Parametric | Parametric |
| Additive mode | Yes | Removed |

For most users the visible difference is minimal. MToon 1.0 cleaned up the spec and removed some rarely-used features. Use 1.0 when building for VRM 1.0; 0.x when building for VRM 0.x.

---

## Core properties

### Base colour & texture

| Property | Effect |
|----------|--------|
| Lit colour (`litFactor`) | Base colour in lit areas |
| Lit texture | Diffuse texture: multiplied with lit colour |
| Alpha mode | Opaque / Mask (cutout) / Blend (transparent) |
| Alpha cutoff | Threshold for Mask mode |

For most models: set lit colour to white and put all colour information in the lit texture. Use mask alpha mode for hair with transparent edges: this gives a hard cutout without sorting issues.

### Shade (shadow)

| Property | Effect |
|----------|--------|
| Shade colour (`shadeFactor`) | Colour in shadow areas |
| Shade texture | Optional shadow colour texture |
| Shading toony (`shadingToonyFactor`) | 0 = smooth gradient, 1 = hard cel boundary |
| Shading shift (`shadingShiftFactor`) | Moves the lit/shadow boundary: negative pushes shadow toward lit areas |

**Shading toony** is the most important toon parameter. Set it to 0.9–1.0 for a clean cel-shaded look. Values below 0.5 give a soft painterly shading that blends toward PBR-style.

**Shading shift** controls how much of the model is in shadow by default. Values around -0.2 to 0 are typical. Too negative and the whole model looks unlit; too positive and shadows nearly disappear.

**Shade colour** should almost never be pure black: it flattens the model. A slightly warm dark tone (desaturated dark brown) or a colour that shifts toward the model's ambient lighting looks more natural.

### Outline

| Property | Effect |
|----------|--------|
| Outline mode | `worldCoordinates` (0.x) / `screenCoordinates` |
| Outline width | Thickness in world/screen units |
| Outline width texture | Per-texture outline width variation |
| Outline colour mode | Fixed colour or mixed with lit colour |
| Outline colour | Outline line colour |
| Outline lighting mix | 0 = fixed colour, 1 = fully lit colour-influenced |

Outline is rendered as a second back-face mesh expanded along normals. Screen-space outlines maintain consistent pixel width at any distance; world-space outlines get thicker when the camera is close.

A typical VTuber model uses outline width of 0.03–0.08 in world space, or 1–3 pixels in screen space. Hair usually gets a slightly thicker outline than skin. Eyes often have outline disabled entirely.

### Rim lighting

Parametric rim light: a Fresnel-style rim highlight that simulates light from behind the model.

| Property | Effect |
|----------|--------|
| Rim colour | Rim highlight colour |
| Rim lighting mix | Blend between rim colour and lit colour |
| Rim fresnel power | Controls falloff: higher = thinner rim |
| Rim lift | Adds ambient rim at non-glancing angles |

Used to add a subtle edge glow: common for hair and clothing. Should be subtle in most cases (low rim colour opacity or high fresnel power).

### MatCap

MatCap (Material Capture) is a sphere texture that adds a fixed view-space reflection/sheen effect.

| Property | Effect |
|----------|--------|
| MatCap texture | A 512×512 or 1024×1024 sphere-map texture |
| MatCap colour | Tint multiplied on the matcap texture |

The MatCap rotates with the camera, not the model: it gives a consistent sheen regardless of viewing angle. Commonly used for hair gloss, eye shine, and metal accessories.

Use an additive or soft-light style matcap texture for subtle gloss. Strong matcap textures tend to look out of place on anime-style models.

### UV animation

Textures can scroll or rotate continuously: useful for magical effects, flowing water, animated patterns.

| Property | Effect |
|----------|--------|
| UV animation scroll X/Y | Continuous texture scroll speed |
| UV animation rotation | Continuous rotation speed |

Applied per-material. Common uses: magic circle rotation, flowing cape patterns, animated eye effects.

### Emission

| Property | Effect |
|----------|--------|
| Emissive colour | Self-luminous colour |
| Emissive texture | Self-luminous texture |
| Emissive multiplier (1.0) | Intensity beyond 1.0 for HDR bloom |

Emission is independent of scene lighting: it always shows at the set brightness. Used for glowing elements: eyes, magic effects, neon accents.

---

## Alpha and transparency

| Mode | Use |
|------|-----|
| Opaque | Solid surfaces: body, most clothing |
| Mask (Cutout) | Hair, fur edges: hard alpha cutout at threshold |
| Blend | Translucent surfaces: sheer fabric, glass, effects |

Blend mode causes rendering order issues in real-time: translucent surfaces may z-fight or render incorrectly when overlapping. Use sparingly. For semi-transparent clothing, a tinted opaque material often looks better than Blend mode.

Double-sided can be enabled per material: needed for hair that is visible from both sides.

---

## Common material setup by part

| Part | Outline | Shade shift | Notes |
|------|---------|-------------|-------|
| Skin | Thin (0.03) | -0.1 to 0 | Warm shade colour |
| Hair | Medium (0.05–0.08) | -0.2 | Matcap gloss, alpha mask for edges |
| Eyes | None | - | Emissive highlights, matcap iris |
| Clothing | Medium | -0.1 to -0.3 | Depends on fabric type |
| Metal | None or thin | 0 to 0.2 | Matcap reflection, high rim |
| Eyelashes | None | - | Alpha blend or mask |
