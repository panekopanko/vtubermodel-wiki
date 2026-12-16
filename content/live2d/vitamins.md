---
title: "Vitamins"
seoTitle: "Vitamins: Free VTube Studio JavaScript Scripting"
description: "Vitamins VTube Studio plugin guide: JavaScript parameter scripting for Live2D models. Free alternative to VBridger for custom parameter logic."
weight: 430
---
[Vitamins](https://store.steampowered.com/app/2187210/Vitamins/) is a free VTube Studio plugin that adds JavaScript-based parameter scripting to your Live2D setup. Think of it as VBridger's Editor DLC, but free and built around a proper code editor rather than a formula field.

- **Cost:** Free
- **Platform:** Windows 10+ (64-bit)
- **Steam:** [store.steampowered.com/app/2187210/Vitamins](https://store.steampowered.com/app/2187210/Vitamins/)
- **Docs:** [de3iar.github.io/Vitamins](https://de3iar.github.io/Vitamins)

---

## What it does

```
iPhone / Android tracking app
            ↓
        Vitamins
  (JavaScript script editor)
            ↓
       VTube Studio
            ↓
       Live2D model
```

Vitamins sits between your tracking input and VTube Studio. It receives face tracking data, runs it through your scripts, and sends processed parameter values to VTS. The scripting layer means you can do anything from simple remapping to complex conditional triggers: things like automatically switching expressions when you make a specific face, or combining multiple blendshapes into a single custom output.

---

## How it compares to VBridger

| | Vitamins | VBridger |
|---|---|---|
| **Cost** | Free | Paid (Editor DLC extra) |
| **Scripting language** | JavaScript | Custom formula syntax |
| **Formula approach** | Full JS with variables, loops, functions | Single-line expressions |
| **Preset library** | Yes | Yes |
| **iOS support** | ✓ | ✓ |
| **Android support** | ✓ | ✓ (Meowface) |
| **USB connection** | ✓ | ✗ |
| **VMC output** | ✗ | ✓ |
| **Platform** | Windows only | Windows only |

If you're already writing custom parameter logic and want full JavaScript flexibility for free, Vitamins is the better tool. If you primarily want VBridger's curve calibration and VMC output, VBridger is still more suited to that use case.

---

## Tracking inputs

Vitamins connects to the same iOS and Android apps as VBridger:

| App | Platform | Cost |
|-----|----------|------|
| iFacialMocap | iOS | $5.99 |
| FaceMotion3D | iOS | $14.99 |
| Meowface | Android | Free |
| VTube Studio (iOS) | iOS | Free |

Both WiFi and USB connections are supported.

---

## Scripting

Vitamins uses JavaScript for parameter scripts. Each output parameter has a script that runs every frame, receiving tracked blendshape values and returning a number to send to VTube Studio.

### Basic example: average bilateral inputs

```js
// Average left and right smile into a single value
return (mouthSmileLeft + mouthSmileRight) / 2;
```

### Conditional trigger

```js
// Output 1 if mouth is open AND brows are down
if (jawOpen > 0.5 && browDown_L + browDown_R > 0.6) {
  return 1;
}
return 0;
```

### Smoothing

```js
// Apply manual smoothing with a lerp
const target = jawOpen;
return lerp(previousValue, target, 0.3);
```

Because it's JavaScript, you can use variables, arrays, conditionals, loops, and any standard JS math: well beyond what single-line formula editors support.

---

## Use cases

- **Emotion detection**: same patterns as [VBridger Emotion Triggers](/live2d/vbridger-cat-ears/) but written in JS
- **Custom parameter remapping**: remap tracking ranges, add dead zones, scale outputs
- **Multi-input blending**: combine 3+ blendshapes into a single parameter
- **Expression auto-triggers**: fire a VTube Studio expression when a face condition is met
- **Physics input generation**: output 0/1 signals to drive physics groups (e.g. expression-driven ear physics)

---

## Known issues

- After recent VTube Studio MediaPipe updates, some users see "no cameras found": check the GitHub issues for workarounds
- "Connect to All" sometimes fails to trigger the VTS permission popup: manually approve the plugin in VTS settings
- IPv4/IPv6 priority mismatches can cause iOS connection failures on some networks

---
