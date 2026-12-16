---
title: "Props & Assets in Warudo"
description: "Select a built-in prop or load a custom one. Props can be: - Positioned freely in the scene - Attached to character bones (hand, head, etc.) - Toggled…"
weight: 810
---
## Adding props

Assets → Add Asset → **Prop**

Select a built-in prop or load a custom one. Props can be:
- Positioned freely in the scene
- Attached to character bones (hand, head, etc.)
- Toggled on/off via hotkey or blueprint

## Attaching to character

1. Select the prop
2. Properties → **Parent** → select your character
3. **Parent Bone** → pick the bone (e.g. `RightHand`, `Head`)
4. Adjust offset position/rotation until it sits correctly

## Asset sources

| Source | What's available |
|--------|----------------|
| **Warudo built-ins** | Basic shapes, lights, cameras, screen captures |
| **Warudo asset store** | Curated paid/free assets |
| **Booth.pm** | Large library of community Unity/Warudo assets |
| **Custom Unity export** | Import any Unity asset as `.warudo` package |

## Screen capture props

Warudo can display a capture of any window or screen as a prop inside the scene: useful for:
- Displaying your game on a floating screen in the scene
- Showing chat overlay in-world
- Browser sources

Assets → Add Asset → **Screen** → select source window.

## Particle effects

Assets → Add Asset → **Particle System** → select a built-in effect (sparkles, sakura, snow, etc.)

Particles can be triggered via blueprint or run continuously. Can be attached to props or character bones.

## Custom assets (Unity workflow)

Warudo uses a Unity-based asset pipeline. To import custom assets:

1. Download Warudo SDK (from official docs)
2. Import asset into a Unity project with Warudo SDK
3. Export as Warudo mod package
4. Place in Warudo's mod folder, reload

This unlocks full custom environments, props, shaders, and effects.
