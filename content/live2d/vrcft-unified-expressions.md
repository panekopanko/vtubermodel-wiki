---
title: "VRCFT Unified Expressions"
seoTitle: "VRCFT Unified Expressions: Cross-Platform Face Tracking"
description: "VRCFT Unified Expressions standard for Live2D: cross-platform face and eye tracking expression names and parameter mapping."
weight: 490
---
Unified Expressions is an open-source face expression framework developed for VRCFaceTracking. It acts as a universal translation layer between tracking hardware and avatar shapes: compatible with ARKit/PerfectSync, SRanipal, and FACS standards.

> Source: [docs.vrcft.io. Unified Blendshapes](https://docs.vrcft.io/docs/tutorial-avatars/tutorial-avatars-extras/unified-blendshapes)

## Why it matters

Standard tracking APIs (ARKit, SRanipal, etc.) have different shape sets. A Unified Expressions rig works with all of them: you implement one shape set, VRCFT handles the remapping per device.

- **ARKit/PerfectSync** users: most base shapes map 1:1
- **SRanipal** (HTC Vive, Droolon): mapped via the same framework
- **Webcam** users: blended shapes fill in for missing data
- **Future hardware**: only VRCFT needs updating, not your avatar

---

## Base Shapes

These are the atomic building blocks. Implement these for maximum fidelity.

### Eyes

#### Gaze
| Shape | What it does |
|-------|-------------|
| `EyeLookOutRight` / `EyeLookOutLeft` | Iris moves away from nose |
| `EyeLookInRight` / `EyeLookInLeft` | Iris moves toward nose |
| `EyeLookUpRight` / `EyeLookUpLeft` | Iris moves up |
| `EyeLookDownRight` / `EyeLookDownLeft` | Iris moves down |

#### Lid
| Shape | What it does |
|-------|-------------|
| `EyeClosedRight` / `EyeClosedLeft` | Eyelid closes |
| `EyeSquintRight` / `EyeSquintLeft` | Lower lid raises, squints |
| `EyeWideRight` / `EyeWideLeft` | Upper lid raises, widens |

#### Pupil
| Shape | What it does |
|-------|-------------|
| `EyeDilationRight` / `EyeDilationLeft` | Pupil dilates (larger) |
| `EyeConstrictRight` / `EyeConstrictLeft` | Pupil constricts (smaller) |

> Pupil shapes require eye-tracking hardware that supports pupil size (e.g. some VR headsets). Not available in ARKit.

### Eyebrows

| Shape | What it does |
|-------|-------------|
| `BrowPinchRight` / `BrowPinchLeft` | Brow pinches inward |
| `BrowLowererRight` / `BrowLowererLeft` | Brow presses downward |
| `BrowInnerUpRight` / `BrowInnerUpLeft` | Inner brow raises (worry) |
| `BrowOuterUpRight` / `BrowOuterUpLeft` | Outer brow raises |

> ARKit `browDownLeft/Right` maps to `BrowLowererLeft/Right + BrowPinchLeft/Right` combined.

### Nose

| Shape | What it does |
|-------|-------------|
| `NoseSneerRight` / `NoseSneerLeft` | Nostril flares, nose/lip area lifts |
| `NasalDilationRight` / `NasalDilationLeft` | Nasal canal opens wider |
| `NasalConstrictRight` / `NasalConstrictLeft` | Nasal canal narrows |

### Cheeks

| Shape | What it does |
|-------|-------------|
| `CheekSquintRight` / `CheekSquintLeft` | Cheek raises, squeezes outer eye |
| `CheekPuffRight` / `CheekPuffLeft` | Cheek inflates with air |
| `CheekSuckRight` / `CheekSuckLeft` | Cheek pulls inward |

> ARKit `cheekPuff` maps to `CheekPuffRight + CheekPuffLeft`. Cheek suck has no ARKit equivalent.

### Jaw

| Shape | What it does |
|-------|-------------|
| `JawOpen` | Jaw drops |
| `MouthClosed` | Lips close independent of jaw |
| `JawRight` / `JawLeft` | Jaw shifts laterally |
| `JawForward` / `JawBackward` | Jaw juts forward/back |
| `JawClench` | Teeth press together |
| `JawMandibleRaise` | Mandible raises |

### Lips: Suck

| Shape | What it does |
|-------|-------------|
| `LipSuckUpperRight` / `LipSuckUpperLeft` | Upper lip rolls inward |
| `LipSuckLowerRight` / `LipSuckLowerLeft` | Lower lip rolls inward |
| `LipSuckCornerRight` / `LipSuckCornerLeft` | Corner of lip sucks in |

> Maps to ARKit `mouthRollUpper` / `mouthRollLower`.

### Lips: Funnel & Pucker

| Shape | What it does |
|-------|-------------|
| `LipFunnelUpperRight` / `LipFunnelUpperLeft` | Upper lip funnels forward |
| `LipFunnelLowerRight` / `LipFunnelLowerLeft` | Lower lip funnels forward |
| `LipPuckerUpperRight` / `LipPuckerUpperLeft` | Upper lip puckers |
| `LipPuckerLowerRight` / `LipPuckerLowerLeft` | Lower lip puckers |

> ARKit `mouthFunnel` → all funnel shapes. ARKit `mouthPucker` → all pucker shapes.

### Mouth

| Shape | What it does |
|-------|-------------|
| `MouthUpperUpRight` / `MouthUpperUpLeft` | Upper lip raises |
| `MouthLowerDownRight` / `MouthLowerDownLeft` | Lower lip lowers |
| `MouthUpperDeepenRight` / `MouthUpperDeepenLeft` | Upper lip deepens |
| `MouthUpperRight` / `MouthUpperLeft` | Upper lip shifts laterally |
| `MouthLowerRight` / `MouthLowerLeft` | Lower lip shifts laterally |
| `MouthCornerPullRight` / `MouthCornerPullLeft` | Corner pulled up/back (smile component) |
| `MouthCornerSlantRight` / `MouthCornerSlantLeft` | Corner slants upward (smile component) |
| `MouthFrownRight` / `MouthFrownLeft` | Corner pulls down |
| `MouthStretchRight` / `MouthStretchLeft` | Corner stretches laterally |
| `MouthDimpleRight` / `MouthDimpleLeft` | Dimple forms at corner |
| `MouthRaiserUpper` / `MouthRaiserLower` | Mouth area raises |
| `MouthPressRight` / `MouthPressLeft` | Lips press tightly |
| `MouthTightenerRight` / `MouthTightenerLeft` | Lip tightens |

### Tongue

| Shape | What it does |
|-------|-------------|
| `TongueOut` | Tongue protrudes forward |
| `TongueUp` / `TongueDown` | Tongue tip moves up/down |
| `TongueRight` / `TongueLeft` | Tongue tip moves sideways |
| `TongueRoll` | Tongue rolls |
| `TongueBendDown` | Tongue bends downward |
| `TongueCurlUp` | Tongue curls upward |
| `TongueSquish` | Tongue squishes flat |
| `TongueFlat` | Tongue flattens |
| `TongueTwistRight` / `TongueTwistLeft` | Tongue twists |

> Most tongue shapes beyond `TongueOut` require dedicated tongue-tracking hardware (e.g. HTC Vive Lip Tracker). ARKit only provides `tongueOut`.

### Throat & Neck

| Shape | What it does |
|-------|-------------|
| `SoftPalateClose` | Soft palate closes |
| `ThroatSwallow` | Throat swallowing motion |
| `NeckFlexRight` / `NeckFlexLeft` | Neck flexes laterally |

---

## Blended Shapes

Pre-combined shapes for simpler rigs or lower-fidelity tracking. Use these when you don't need full per-side independence.

| Shape | Description | Composed from |
|-------|-------------|---------------|
| `EyeClosed` | Both eyes close | `EyeClosedRight + EyeClosedLeft` |
| `EyeWide` | Both eyes widen | `EyeWideRight + EyeWideLeft` |
| `EyeSquint` | Both eyes squint | `EyeSquintRight + EyeSquintLeft` |
| `EyeDilation` | Both pupils dilate | `EyeDilationRight + EyeDilationLeft` |
| `EyeConstrict` | Both pupils constrict | `EyeConstrictRight + EyeConstrictLeft` |
| `BrowDownRight` | Right brow down and in | `BrowLowererRight + BrowPinchRight` |
| `BrowDownLeft` | Left brow down and in | `BrowLowererLeft + BrowPinchLeft` |
| `BrowDown` | Both brows down | `BrowLowererRight + BrowLowererLeft + BrowPinchRight + BrowPinchLeft` |
| `BrowInnerUp` | Inner brows worried | `BrowInnerUpRight + BrowInnerUpLeft` |
| `BrowUpRight` | Right brow worried | `BrowInnerUpRight + BrowOuterUpRight` |
| `BrowUpLeft` | Left brow worried | `BrowInnerUpLeft + BrowOuterUpLeft` |
| `BrowUp` | Both brows raised | `BrowInnerUpRight + BrowInnerUpLeft + BrowOuterUpRight + BrowOuterUpLeft` |
| `NoseSneer` | Full face sneer | `NoseSneerRight + NoseSneerLeft` |
| `NasalDilation` | Both nostrils dilate | `NasalDilationRight + NasalDilationLeft` |
| `NasalConstrict` | Both nostrils constrict | `NasalConstrictRight + NasalConstrictLeft` |
| `CheekPuff` | Both cheeks puff | `CheekPuffRight + CheekPuffLeft` |
| `CheekSuck` | Both cheeks suck in | `CheekSuckRight + CheekSuckLeft` |
| `CheekSquint` | Both cheeks raise | `CheekSquintRight + CheekSquintLeft` |
| `LipSuckUpper` | Upper lips tuck in | `LipSuckUpperRight + LipSuckUpperLeft` |
| `LipSuckLower` | Lower lips tuck in | `LipSuckLowerRight + LipSuckLowerLeft` |
| `LipSuck` | Both lips tuck in | all four LipSuck shapes |
| `LipFunnelUpper` | Upper lips funnel | `LipFunnelUpperRight + LipFunnelUpperLeft` |
| `LipFunnelLower` | Lower lips funnel | `LipFunnelLowerRight + LipFunnelLowerLeft` |
| `LipFunnel` | All lips funnel | all four LipFunnel shapes |
| `LipPuckerUpper` | Upper lip pushes out | `LipPuckerUpperRight + LipPuckerUpperLeft` |
| `LipPuckerLower` | Lower lip pushes out | `LipPuckerLowerRight + LipPuckerLowerLeft` |
| `LipPucker` | Both lips push out | all four LipPucker shapes |
| `MouthUpperUp` | Upper lip raises | `MouthUpperUpRight + MouthUpperUpLeft` |
| `MouthLowerDown` | Lower lip lowers | `MouthLowerDownRight + MouthLowerDownLeft` |
| `MouthOpen` | Mouth opens, teeth visible | `MouthUpperUpRight + MouthUpperUpLeft + MouthLowerDownRight + MouthLowerDownLeft` |
| `MouthRight` | Mouth shifts right | `MouthUpperRight + MouthLowerRight` |
| `MouthLeft` | Mouth shifts left | `MouthUpperLeft + MouthLowerLeft` |
| `MouthSmileRight` | Right side smiles | `MouthCornerPullRight + MouthCornerSlantRight` |
| `MouthSmileLeft` | Left side smiles | `MouthCornerPullLeft + MouthCornerSlantLeft` |
| `MouthSmile` | Full smile | all four CornerPull + CornerSlant shapes |
| `MouthSadRight` | Right side sad | `MouthFrownRight + MouthStretchRight` |
| `MouthSadLeft` | Left side sad | `MouthFrownLeft + MouthStretchLeft` |
| `MouthSad` | Full sad mouth | all four Frown + Stretch shapes |
| `MouthStretch` | Mouth stretches wide | `MouthStretchRight + MouthStretchLeft` |
| `MouthDimple` | Both dimples | `MouthDimpleRight + MouthDimpleLeft` |
| `MouthTightener` | Mouth tightens | `MouthTightenerRight + MouthTightenerLeft` |
| `MouthPress` | Lips press together | `MouthPressRight + MouthPressLeft` |

---

## vs ARKit: Key Differences

| Unified Expressions | ARKit Equivalent | Notes |
|--------------------|-----------------|-------|
| `EyeClosedLeft` | `1 - eyeBlinkLeft` | UE uses closed=1; ARKit uses blink=1. Inverted. |
| `BrowLowererLeft + BrowPinchLeft` | `browDownLeft` | UE splits the motion into two components |
| `CheekPuffLeft + CheekPuffRight` | `cheekPuff` | UE tracks per-cheek; ARKit is combined |
| `LipSuckUpper/Lower` | `mouthRollUpper/Lower` | Different names, same motion |
| `MouthCornerPullLeft + MouthCornerSlantLeft` | `mouthSmileLeft` | UE decomposes smile into pull + slant |
| `MouthFrownLeft + MouthStretchLeft` | `mouthFrownLeft` | UE decomposes frown into frown + stretch |
| `TongueUp/Down/Left/Right` etc. | - | No ARKit equivalent: requires dedicated hardware |
| `NasalDilation/Constriction` | - | No ARKit equivalent |
| `CheekSuck` | - | No ARKit equivalent |
| `JawClench` | - | No ARKit equivalent |
| `EyeDilation/Constriction` | - | No ARKit equivalent: requires eye-tracking HMD |

---

## Rig Strategy

- **Full rig:** implement all base shapes: future-proof and gives VRCFT maximum control
- **Mid rig:** implement blended shapes only. Faster to build, fine for streaming
- **Minimal rig:** just ARKit/PerfectSync names. Works with VBridger, no VRCFT needed

For Live2D, VRCFT sends parameters via VTube Studio's plugin API: same pipeline as VBridger. You'd map UE shape names to your Cubism param names inside VTS.
