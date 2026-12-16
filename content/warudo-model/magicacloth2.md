---
title: "MagicaCloth 2"
description: "MagicaCloth 2 is a Unity cloth and hair simulation component used for Warudo SDK models. It produces significantly more realistic physics than VRM spring…"
weight: 880
---
MagicaCloth 2 is a Unity cloth and hair simulation component used for Warudo SDK models. It produces significantly more realistic physics than VRM spring bones, actual cloth simulation with wind, collision, and inter-cloth interaction, at the cost of more setup time and higher CPU usage.

See [MagicaCloth 2 on the Unity Asset Store](https://assetstore.unity.com/packages/tools/physics/magica-cloth-2-242307).

---

Use spring bones for hair and small accessories, MagicaCloth 2 for skirts, capes and coats that need to drape and collide. Full comparison: [Spring Bones vs MagicaCloth 2](/3d-modelling/springbones-vs-magicacloth2/).

## Component types

### BoneCloth

Simulates a chain or tree of existing bones: similar to VRM spring bones but with cloth-style simulation.

Best for: hair with natural drape, fur/feather chains, long ribbons.

Each BoneCloth component takes a root bone and simulates the chain downward. You configure it per root rather than per individual bone, which is faster to set up than VRM spring bones for complex hair.

### MeshCloth

Simulates directly on a mesh's vertices: the actual geometry moves, not just bones driving it.

Best for: skirts, capes, loose fabric, long coats, anything with a cloth silhouette that should drape realistically.

MeshCloth requires the mesh to have a reasonable vertex density in the simulated area: too few vertices and the cloth looks blocky.

### BoneSpring

A lighter simulation mode that behaves more like traditional spring bones: useful for small bouncy accessories where full cloth simulation is overkill.

---

## Setup workflow

### BoneCloth setup

1. Add the `MagicaCloth2` package to your Unity project via Package Manager or Asset Store
2. In your avatar's hierarchy, select the root bone of the chain you want to simulate (e.g. `HairBack_Root`)
3. Add Component → MagicaCloth2 → **BoneCloth**
4. In the component: add the root bone to the **Root List**
5. Configure parameters (see below)
6. Press **Build** in the component to generate the simulation

### MeshCloth setup

1. Select the mesh object you want to simulate (e.g. the skirt mesh)
2. Add Component → MagicaCloth2 → **MeshCloth**
3. In **Paint Mode**, paint which vertices are fixed (white = fixed/pinned, black = free to simulate)
4. Fixed vertices are pinned to the skeleton; free vertices simulate
5. Configure parameters and press **Build**

Paint carefully: the waistband and any seamed/attached edges should be fully pinned. The hem should be fully free.

---

## Key parameters

### Radius

The collision radius of each simulated point. Larger radius = more inter-cloth and self-collision padding. Too small and cloth clips through itself; too large and cloth looks puffy.

### Gravity

Scale and direction of gravity applied to the simulated points. Default is downward at 1.0. Reduce for lighter fabrics (chiffon, tulle); leave at 1.0 for heavier materials.

### Damping

How quickly motion stops. Higher damping = cloth settles faster after movement. Lower = more oscillation and swing. Hair usually wants moderate damping; heavy fabric wants higher.

### Stiffness

Resistance to bending. Higher stiffness = stiffer cloth that resists deformation. A stiff cape behaves differently from a loose skirt: tune this per material type.

### Wind

Wind parameters define a wind field applied to the simulation:

| Setting | Effect |
|---------|--------|
| Wind influence | How strongly wind affects this component |
| Wind directionality | 0 = omnidirectional turbulence, 1 = directional |
| Wind turbulence | Random variation on top of base wind direction |

Wind is configured globally in the scene, per-component influence then scales it. Warudo has a Wind component you can place in your scene to drive all MagicaCloth simulations.

### Colliders

MagicaCloth colliders define shapes that the simulation collides with: body, arms, and legs stop cloth from clipping through the character.

Add colliders to the body bones:
- Sphere collider on `hips`, `spine`, `chest` for torso
- Capsule colliders on `leftUpperLeg`, `leftLowerLeg` for legs

The more accurate the colliders, the better cloth interaction, but each collider adds simulation cost.

---

## Warudo SDK integration

MagicaCloth 2 works in Warudo via the Warudo Unity SDK:

1. Set up your avatar in Unity with the Warudo SDK imported
2. Add MagicaCloth 2 components to the avatar's bones/meshes
3. Configure and build each component
4. Export the avatar as a `.warudo` asset using the Warudo SDK exporter
5. Import the `.warudo` asset into Warudo

The `.warudo` asset format preserves the MagicaCloth 2 simulation components: they run inside Warudo at runtime exactly as they do in Unity's Play mode.

---

## Performance budget

MagicaCloth 2 is CPU-intensive. Rough guidelines:

| Usage | CPU cost |
|-------|---------|
| 1–2 BoneCloth chains (hair) | Low |
| 3–5 BoneCloth chains | Medium |
| 1 MeshCloth (skirt) | Medium |
| 2+ MeshCloth + multiple BoneCloth | High |

Test in Warudo with a frame time overlay. If cloth simulation is taking more than 2–3ms per frame, reduce component count, increase the simulation iteration step, or reduce cloth mesh density.
