---
title: "VBridger Scripting & Editor"
seoTitle: "VBridger Scripting & Equation Editor"
description: "VBridger equation editor reference: custom parameter formulas, function syntax, practical scripting examples, and advanced Live2D parameter control."
weight: 400
---
VBridger's Editor DLC adds a custom parameter system with an equation editor: letting you create new output parameters derived from any combination of tracked inputs using math, logic, and functions.

> Official docs: [github.com/PiPuProductions/VBridger-Documentation/wiki](https://github.com/PiPuProductions/VBridger-Documentation/wiki)

---

## What the Editor DLC adds

Without the Editor, VBridger maps ARKit inputs to outputs with curve adjustment. With the Editor, you can:

- Create entirely new parameters derived from equations
- Combine multiple ARKit inputs into a single output
- Apply conditional logic (if this, then that)
- Use trigonometric functions for smooth remapping
- Generate 3D vector outputs (VMC body parameters)
- Build custom phoneme blends from blendshape combos

---

## Interface overview

| Element | Location | What it does |
|---------|----------|-------------|
| File name | Top left | Current config file name |
| File path | Bottom center | Full path to config file |
| Search box | Top | Find parameters by name |
| Parameter list | Main panel | All input/output params |
| Equation editor | Per-param | Write the formula for that output |
| Expand arrow | Per-param | Show modifiers and curve for the param |

---

## Base settings (no DLC required)

| Setting | What it does |
|---------|-------------|
| **Load** | Load a saved `.vbridger` settings file |
| **Save** | Save current settings |
| **Debug Values** | Show live numbers next to each output |
| **Display Face** | Toggle the 3D face preview |
| **Language** | Change UI language: also changes the language used when typing equations |
| **Delay** | Global output delay in milliseconds |

> If you overwrite your Default.vbridger file accidentally, go to Steam → right-click VBridger → Properties → Local Files → Verify Integrity of Files to restore factory defaults.

---

## Creating a new output parameter

1. Click **Add New Output**
2. Name the parameter: this becomes the VTube Studio parameter name it sends to. The name must match exactly what your Live2D model uses.
3. Click into the equation field
4. Write your equation using any available inputs and functions
5. Click outside or press Enter: valid equations turn **green**, invalid turns **red**
6. Set Min, Default, and Max (see below)
7. Assign to your VTube Studio model's corresponding parameter

**Note:** You cannot rename an output while VBridger is connected to any external app. Disconnect first.

### Editor color coding

- **Pink**: math operators and functions
- **Blue**: plain values and blendshape input names (unrecognised names stay blue and the box turns red on confirm)

---

## Min, Default, Max

These three values tell VTube Studio how to interpret the equation's output range. They don't affect the equation itself: they change how VTS maps the output to your parameter.

| Field | What it means |
|-------|--------------|
| **Min** | The lowest value VTS should expect from this output |
| **Max** | The highest value VTS should expect |
| **Default** | The resting/neutral value, usually `0`, but `1` for open-eye params |

**Example: EyeOpen:**

```
1 - eyeBlinkLeft + (eyeWideLeft / 2)
```

- Blink is inverted (1 = open, 0 = closed), so Default = `1`
- Min = `0` (fully closed)
- Max = `1.5` (blink open + some eye wide)

**Example: MouthX:**

```
mouthLeft - mouthRight
```

- Neutral = `0`, so Default = `0`
- Min = `-1`, Max = `1`

---

## Per-output delay

Each output can have its own delay modifier (in ms), separate from the global Delay setting. This lets you offset the timing of individual parameters: for example, delaying a cheek puff slightly behind a smile to feel more natural.

---

---

## Equation syntax

### Input variables

Reference any tracked blendshape by name:

```
jawOpen
mouthSmileLeft
eyeBlinkLeft
browInnerUp
cheekPuff
tongueOut
```

Use them directly in equations:

```
jawOpen * 1.2
(mouthSmileLeft + mouthSmileRight) / 2
```

### Operators

| Operator | Symbol |
|----------|--------|
| Add | `+` |
| Subtract | `-` |
| Multiply | `*` |
| Divide | `/` |
| Power | `^` |
| Parentheses | `()` |

### Functions

| Function | Description |
|----------|-------------|
| `abs(x)` | Absolute value |
| `sqrt(x)` | Square root |
| `sin(x)` | Sine (radians) |
| `cos(x)` | Cosine |
| `tan(x)` | Tangent |
| `asin(x)` / `acos(x)` / `atan(x)` | Inverse trig |
| `atan2(y, x)` | Two-argument arctangent |
| `sinh(x)` / `cosh(x)` / `tanh(x)` | Hyperbolic trig |
| `log(x)` | Natural logarithm |
| `log10(x)` | Base-10 logarithm |
| `exp(x)` | e^x |
| `round(x)` | Round to nearest integer |
| `floor(x)` | Round down |
| `ceil(x)` | Round up |
| `sign(x)` | -1, 0, or 1 |
| `min(a, b)` | Minimum of two values |
| `max(a, b)` | Maximum of two values |
| `clamp(x, lo, hi)` | Clamp x between lo and hi |
| `lerp(a, b, t)` | Linear interpolation |
| `approx(a, b)` | Returns 1 if a ≈ b, else 0 |
| `rand()` | Random float 0–1 |
| `time` | Elapsed time in seconds |

### Conditional logic

```
if(condition, true_value, false_value)
```

Combine conditions with:
- `&&`: AND
- `||`: OR

**Examples:**

```
# Only output if above threshold
if(jawOpen > 0.1, jawOpen, 0)

# Blend between two inputs based on a third
if(mouthSmileLeft > 0.5, mouthSmileLeft, mouthFrownLeft)

# Combine AND condition
if(jawOpen > 0.2 && mouthClose < 0.3, 1, 0)
```

---

## Practical equation examples

### Average bilateral blendshapes into one param

```
(mouthSmileLeft + mouthSmileRight) * 0.5
```

Use when your Live2D model has a single symmetric smile param instead of L/R split.

### Boost a weak signal

```
clamp(tongueOut * 2.0, 0, 1)
```

Doubles the tongue value then clamps it: if tongue tracking is weak, this brings it up to useful range.

### Dead zone (ignore noise below threshold)

```
if(cheekPuff > 0.08, cheekPuff, 0)
```

Below 0.08 the param outputs 0: prevents idle micro-movements from firing cheek puff.

### Remap range (only use middle portion of input)

```
clamp((jawOpen - 0.1) / 0.7, 0, 1)
```

Ignores the bottom 10% (dead zone) and scales so 80% input = full output.

### Smooth step (ease in/out response)

```
x = clamp(jawOpen, 0, 1)
x * x * (3 - 2 * x)
```

Applies a cubic ease: slow at extremes, fast in middle. Makes jaw feel less mechanical.

Note: VBridger equations are single-expression, not multi-line. For smooth step, rewrite inline:

```
clamp(jawOpen,0,1) * clamp(jawOpen,0,1) * (3 - 2 * clamp(jawOpen,0,1))
```

### Combine two inputs for a derived expression

```
(browDownLeft + browDownRight) * 0.5 * (1 - browInnerUp)
```

Angry brow: average of both brow-downs, suppressed when inner brow is up (which would be worried, not angry).

### Triggered output (binary on/off above threshold)

```
if(tongueOut > 0.3, 1, 0)
```

Sends a clean 0 or 1: useful for triggering a boolean expression rather than an analog value.

---

## Vector mode (VMC body output)

When a parameter is named `Body`, VBridger creates three outputs: `BodyX`, `BodyY`, `BodyZ`.

Vector mode lets you output spatial data for VMC-compatible 3D applications (Warudo, VSeeFace). Use this when bridging ARKit face tracking into a VMC body tracking pipeline.

---

## Tips

- Build equations incrementally: start with just the raw input, confirm it's working, then add math
- Use `clamp(x, 0, 1)` liberally: unclamped values can send >1.0 to VTube Studio and cause unexpected behavior
- The `time` variable enables oscillating outputs: e.g. `sin(time) * 0.05 + 0.95` for a subtle idle scale pulse
- Save different Editor configs for different models or use cases: load them from the file panel
- If an equation shows red, check: mismatched parentheses, typo in a blendshape name, or unsupported syntax


---

## Worked examples

See [Emotion Triggers](/live2d/vbridger-cat-ears/): auto-triggering expressions and physics from `approx()` and `if()` formulas, plus an [accumulator](/live2d/vbridger-cat-ears/#gradual-build-up-the-accumulator) that builds an effect up over a few seconds and fades it out.
