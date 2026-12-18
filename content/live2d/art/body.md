---
title: "Body & Arms"
seoTitle: "Live2D Body Art Separation: Torso, Neck, Chest, Arms, Hands"
description: "How to cut the body for Live2D: neck, torso, chest, arms and hands, with an example layer tree, levels of separation and common mistakes."
weight: 287
---
The body is **secondary movement**: it follows the head with body sway and breathing, and the chest gets physics. Rigging it: [Body & Arms](/live2d/body/) and [Chest](/live2d/chest/).

## Example

```
[Arm_L]
  Hand_L             one layer per hand pose (open, fist, peace)
  Arm_Lower_L
  Arm_Upper_L
[Torso]
  Chest_L            separate sides for physics (optional)
  Chest_R
  Torso
  Neck
  Neck_Shadow
  Torso_Back         inside of the collar, back of the clothes
[Arm_R]              same as Arm_L
[Legs]
  Leg_L
  Leg_R
```

## How much to separate

| Level | Layers | You get |
|-------|--------|---------|
| **Beginner** | Head and torso | Body sway, breathing |
| **Medium** | Adds upper and lower arms, neck | Arm sway |
| **Advanced** | Adds torso front and back, shoulders, hands or fingers, chest sides | Full-body motion, hand poses, chest physics |

## Drawing it

- **Draw the neck tall,** up to about nose height. The rigger can shorten it, but can't add what isn't drawn.
- **Draw every joint in full:** shoulder, elbow, wrist. Rotate the parts around the joint to check for gaps.
- **Draw the body under the clothes,** so outfits can be added or swapped later.
- **Soft shading can stay in the colour layer,** but not at joints.

## Common mistakes

| Mistake | Result |
|---------|--------|
| Short neck | Gaps on head turns |
| Joints cut flat | Gaps at the elbow and shoulder when arms move |
| Arm merged with the torso | Arms can't move |
