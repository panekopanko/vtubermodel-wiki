---
title: "Chest"
seoTitle: "Live2D Chest Physics: Bust Parameters and Settings by Size"
description: "Live2D chest and bust physics: the four core parameters, ranges and mobility by chest size, and deformer setup."
weight: 375
---
Bust physics is typically 4 parameters per side. The exact range and mobility scales with chest size, larger busts need more range and longer delay, smaller busts need tight constraints to avoid looking exaggerated.

Example layers: [Art: Body & Arms](/live2d/art/body/).

## The 4 core parameters

{{< video id="VnNSFXYNQ04" title="Live2D Tips 04: natural chest physics with four physics groups" author="MosoUriya妄想販售屋" authorUrl="https://www.youtube.com/@mosouriya" note="Chinese. Four sets of physics parameters for a soft, bouncy, weighty chest" >}}


- **Breast Up/Down (Y):** Vertical bounce: the primary physics param. Drives up on compression (body lean forward) and down on extension. Larger busts: wider range (-1 to 1). Smaller: tighter (-0.5 to 0.5). This is the param physics drives directly.
- **Breast Side to Side (X):** Horizontal shift left/right driven by BodyAngleX. Both sides shift together slightly on head turn, and shift independently on extreme lean. Keep range subtle: wide range looks cartoonish.
- **Breast Compress/Expand (S):** Scale param: the bust compresses (squishes inward) on upward bounce peak and expands slightly on downward peak. Simulates mass deformation. Small range: ±0.1–0.2. This is what makes physics feel weighty vs floaty.
- **Breast Z (Depth):** Forward/back in perspective. Controlled by AngleY (head nod / body lean). As the character leans forward, bust shifts forward in Z and compresses slightly. As they lean back, it recedes. Subtle range: 0 to 0.3 is usually enough.

## Scaling by chest size

- **Small / flat chest:** Y range ±0.2–0.3. X range ±0.15. S range ±0.05. Z range 0–0.15. Very low Mobility (0.2–0.3), Spring type. Movement should barely register: stiffness reads as natural.
- **Medium chest:** Y range ±0.4–0.6. X range ±0.2–0.3. S range ±0.1. Z range 0–0.2. Mobility 0.35–0.5. Spring type. Visible but not exaggerated.
- **Large chest:** Y range ±0.7–1.0. X range ±0.3–0.4. S range ±0.15–0.2. Z range 0–0.3. Mobility 0.45–0.6. Spring type with slightly longer Delay (0.2–0.35). The extra delay is what reads as weight.

## Deformer & physics setup

- **Separate L/R deformers:** Use separate left and right warp deformers so the sides move slightly out of sync, which looks more natural.
- **Parent under body:** Parent bust deformers under the body deformer, not the head. Bust should follow body lean, not head rotation.
- **Physics input:** Map to BodyAngleX and BodyAngleY with Wind at 0. Only body movement should drive it.
- **Clothing layer:** If there's a shirt/jacket over the bust, add a second physics group for the outer layer with 20–30% lower Mobility. The inner layer moves more than the outer.

## Template settings

A starting point to copy into Cubism, explained on [Jiggle Physics](/live2d/physics/#template-settings).

{{< physics-presets only="chest" >}}

For how physics groups work in general, see [Jiggle Physics](/live2d/physics/).
