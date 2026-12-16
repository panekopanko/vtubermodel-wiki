---
title: "Setting VRM Template in Blender"
seoTitle: "VRM in Blender: 3D VTuber Model Workflow"
description: "How to work with VRM files in Blender for 3D VTuber models. Import, edit, rig, and export VRM with the VRM Addon for Blender."
weight: 600
---
How to set up and export a VRM model in Blender using the VRM Add-on.

> Based on: [CGPaws. Setting VRM Template in Blender](https://cgpaws.substack.com/p/setting-vrm-template-in-blender)
> Addon version: 2.20.12 · Blender: 3.3.12

---

## Prerequisites

1. Install the [VRM Add-on for Blender](https://vrm-addon-for-blender.info/en/)
2. Enable it in Preferences → Add-ons → search "VRM"
3. Access VRM settings via the **N-panel → VRM tab** in the 3D viewport

---

## Creating the armature

In the N-panel → VRM tab:

- **Create VRM Model**: generates a basic humanoid armature with correct VRM bone names
- **Validate VRM Model**: checks readiness for export, lists any errors

Start in **T-Pose**: arms out horizontally, palms facing down. This is the required rest pose for VRM.

---

## Meta settings

Fill in before export:

| Field | Notes |
|-------|-------|
| Title | Your model's name |
| Author | Your name |
| Version | Model version string |
| License | VRM license type |
| Thumbnail | PNG image, 256×256 recommended: shown in app model selectors |

For VRM 1.0: multiple authors go on separate lines. Explicit copyright URL, contact, and third-party attribution fields are available.

---

## Humanoid bone configuration

### Automatic bone assignment

Click **Automatic Bone Assignment**: the addon maps your armature's bones to VRM humanoid roles based on naming conventions.

Required bones (must be assigned):
- Hips, Spine, Chest, Neck, Head
- UpperArm, LowerArm, Hand (L/R)
- UpperLeg, LowerLeg, Foot (L/R)

Optional but recommended:
- Shoulders, UpperChest, Toes
- All finger bones (needed for hand tracking)

Review the assignment and correct any wrong mappings manually.

### Bone behavior (VRM 0.x)

| Setting | Effect |
|---------|--------|
| Stretch Settings | How much bone can stretch |
| Twist Settings | How much bone can twist (used for forearm/upper arm) |
| Feet Spacing | Distance between feet at rest |
| Translate DoF | Enables translation (position movement) on bones: keep off for most bones except hips |

VRM 1.0 removes these settings in favor of Node Constraints.

---

## Expressions (Blend Shape Proxy / VRM Expressions)

Expressions group blendshape weights, and optionally material changes, into a named preset.

### Creating expressions

1. VRM tab → **Blend Shape Proxy** (0.x) or **Expressions** (1.0)
2. Add a new group / expression
3. Name it (or select a preset: Happy, Angry, Sad, Surprised, Relaxed)
4. Add blendshape bindings: select mesh → select shape key → set weight
5. Optionally add **Material Values** for color changes (e.g. blush color for a happy expression)

### Is Binary

Enable for blink expressions: snaps value to 0 or 1 rather than interpolating. Prevents half-blink states.

### VRM 1.0 override settings

Each expression can suppress procedural behavior:
- **Override Mouth** → None / Block / Blend: stops lipsync when expression fires
- **Override Blink** → None / Block / Blend: stops auto-blink
- **Override LookAt** → None / Block / Blend: stops gaze tracking

Use Block for sleep or shocked expressions where natural lipsync would look wrong.

### VRM 1.0 Texture Transform Binds

In addition to material color changes, 1.0 expressions can animate UV scale and offset: useful for scrolling textures, animated details, or highlighting effects on expression change.

---

## First-person settings

Defines how the model renders in first-person view (VR):

| Setting | What it does |
|---------|-------------|
| First Person Bone | Bone for VR camera position (usually Head) |
| First Person Bone Offset | Fine-tune camera height above the bone |
| Look At Type | Bone (moves actual eye bones) or BlendShape (drives eye shape keys) |
| Mesh classification | Mark head as ThirdPersonOnly, body as Both |

**Look At parameters:**
- **Range Map Horizontal/Vertical Inner/Outer**: maps yaw/pitch angles to bone rotation or blendshape values
- Example: 30° upward gaze maps to a specific eye bone rotation value

VRM 1.0 separates First Person and Look At into distinct panels, and adds **Preview Target**: an object you can move to visualize eye tracking in the viewport.

---

## Spring bones

Physics for hair, clothing, and accessories. Per-bone configuration (VRM 1.0, not inherited from parent like 0.x).

### Setting up a spring bone chain

1. Select the root bone of the chain (e.g. `Hair_Root`)
2. VRM tab → **Spring Bones** → Add Spring
3. Add joints: each joint in the chain (hair_a → hair_b → hair_c → hair_d)
4. Per-joint settings:

| Parameter | Effect |
|-----------|--------|
| Stiffness | How strongly bone returns to rest (low = floppy, high = stiff) |
| Drag Force | Deceleration per frame: how quickly motion dies down |
| Gravity Power | Strength of gravity pull |
| Gravity Direction | Usually (0, -1, 0) for downward |
| Hit Radius | Sphere radius for collision detection |

5. Set **Center Bone** (usually Root or Hips): reference point that prevents excessive world-space drift during fast movement
6. Add **Collider Groups** to prevent hair clipping through the head

### Adding colliders

1. Select a bone that needs collision (e.g. Head)
2. VRM tab → **Colliders** → Add
3. Choose shape: **Sphere** or **Capsule**
4. Set offset (local position relative to bone) and radius
5. Group colliders: VRM tab → **Collider Groups** → assign colliders → assign groups to spring bones that should collide

**Capsule collider**: good for head and torso. Covers a long area without needing many spheres.

### VRM 1.0 enable animation

Toggle **Enable Animation** in spring bone settings to visualize physics during Blender timeline playback.

---

## Material setup (MToon)

1. Select mesh → Material Properties
2. Enable **VRM MToon Material**: this configures the correct shader node tree
3. Key settings:

| Property | Notes |
|----------|-------|
| Lit Color | Base color (HSV: V=1.0 keeps luminosity during shading) |
| Shade Color | Shadow color: Lit minus Shade = shading intensity |
| Shading Toony | 1.0 = hard cel line, lower = soft gradient |
| Shading Shift | Moves the shadow boundary |
| Alpha Mode | Opaque / Cutoff / Transparent |
| Double Sided | Render front and back faces |
| Outline Width Mode | None / World Coordinates / Screen Coordinates |

Enable **Export Shape Key Normals** for meshes that use shape keys, otherwise normals won't update correctly on expression blend.

---

## Pre-export checklist

1. In Pose Mode → **Clear User Transforms** (removes any test posing)
2. Leave skeleton in **Rest Position** (not Pose Position)
3. Edit Mode → delete unused bone layers
4. Select all mesh objects
5. Apply **Mask modifier** with vertex groups to cut body mesh under clothing (prevents visible through-body clipping)
6. Remove all modifiers except:
   - Armature
   - MToon Outline (if used)

---

## Export

1. Select all objects that should be in the VRM
2. VRM tab → **Validate VRM Model**: fix any errors listed
3. **File → Export → VRM**
4. In the export operator panel: select VRM 0.0 or 1.0
5. Export

**Post-export:** Import the exported `.vrm` back into Blender or open in Warudo/VSeeFace to verify expressions, materials, spring bones, and metadata all loaded correctly.

**Export both versions:** In the operator panel, switch between VRM 0.0 and 1.0 and export separately for maximum compatibility.
