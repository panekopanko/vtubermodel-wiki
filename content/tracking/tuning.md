---
title: "How to Tune Face Tracking"
seoTitle: "Tuning VTuber Face Tracking: Fixing Jitter & Calibration"
description: "How to tune VTuber face tracking: fix jitter, calibrate ranges, improve responsiveness, and get clean tracking in VTube Studio and Warudo."
weight: 500
---
Getting tracking set up is step one. Getting it to feel natural is the real work.

---

## General principles

- **Garbage in, garbage out**: tracking quality is limited by lighting and camera position before any software setting
- **Tune in the order: environment → calibration → curves → smoothing**
- **One change at a time**: change one setting, test, decide, then move to the next

---

## Environment first

Before touching any software setting:

**Lighting**
- Light your face from the front, not from behind (backlight destroys tracking)
- Even, diffuse lighting is better than a single strong source: no deep shadows on half your face
- Color temperature matters: very warm or very blue light confuses some trackers
- A cheap ring light pointed at your face makes a noticeable difference

**Camera position**
- Mount at eye level or very slightly above, not looking up at your chin
- Distance: 40–70cm from face for webcams. iPhone tracking can handle more distance.
- Minimize movement of the camera during streaming: if it wobbles, tracking will jitter

**Background**
- A busy background behind you can confuse face detection on some trackers
- Plain or blurred background is better for tracking stability

---

## VTube Studio: webcam tuning

### Calibration

1. Open VTS → Camera settings
2. Position your face in the green outline
3. Hold a neutral expression: eyes open, mouth closed, looking straight ahead
4. Click **Calibrate**: do this fresh every session, especially if you moved

### Tracking settings

| Setting | What it does | Start here |
|---------|-------------|-----------|
| **Face smoothing** | Averages values over time: reduces jitter, adds lag | 40–60 |
| **Eye openness** sensitivity | How wide your eyes need to open to register as 1.0 | Adjust until natural blink reads correctly |
| **Mouth sensitivity** | How open your mouth needs to be for full jaw drop | Lower if talking fires too easily |
| **Eye gaze sensitivity** | How far you need to look to move the iris | Higher = more sensitive |

### If tracking is jittery

- Increase face smoothing (but too high = laggy)
- Check lighting: usually the real cause
- Disable autofocus on your webcam (software or physical switch)
- Try NVIDIA tracker if you have an RTX GPU, often smoother than MediaPipe

### If tracking loses your face

- Check that nothing is obscuring your face (hair, glasses reflection)
- Improve lighting
- Lower the minimum detection confidence in advanced settings

---

## VBridger: iPhone ARKit tuning

### Input curves

Each blendshape has an input curve: maps raw ARKit value (0–1) to output value.

**Typical adjustments:**

| Issue | Fix |
|-------|-----|
| Cheek puff fires without puffing | Raise the minimum threshold / add dead zone at bottom |
| Smile reaches max too easily | Pull the curve down: steepen the response at top |
| Eye blink only half-closes the model | Increase output ceiling above 1.0 |
| Mouth overshoots on big vowels | Lower the multiplier |
| Tongue barely moves | Steepen the curve in the upper range |

### Calibration

1. Sit in your normal streaming position
2. Hold your natural resting expression
3. Hit **Reset Calibration** in VBridger
4. Make a few exaggerated expressions to confirm the range is captured

Recalibrate if you move significantly or change lighting.

### Reducing jitter

- Increase **Smoothing** per parameter in VBridger: start around 0.3–0.5
- Don't over-smooth: lipsync especially needs responsiveness
- For brow jitter specifically: brows are the most sensitive part of ARKit; more smoothing there than on mouth is usually right

---

## Warudo: tracking tuning

### Blendshape sensitivity

Character → Face Tracking → expand blendshape list → adjust multiplier per shape

Same logic as VBridger curves: lower multiplier if something fires too strongly, raise if it's not reaching full expression.

### Dead zones

Some trackers allow a dead zone: a range near 0 where input is ignored. Useful for:
- Preventing idle micro-expressions from constantly firing subtle mouth/brow movement
- Stopping cheek/tongue from registering noise as real movement

### Head rotation range

If your model's head rotates too much or too little relative to your actual head:
Character → Face Tracking → **Head Rotation Multiplier** → scale down (e.g. 0.8) to dampen, up (e.g. 1.2) to amplify

---

## Improving tracking quality: quick reference

| Problem | Most likely cause | Fix |
|---------|-----------------|-----|
| Face detection drops out | Poor lighting or fast movement | Better lighting, slower movements |
| Brows twitch randomly | Over-sensitive tracker | Increase smoothing on brow params |
| Mouth over-fires when speaking | Sensitivity too high | Lower mouth sensitivity / curve |
| Eyes don't fully close on blink | Threshold too high | Lower blink threshold in settings |
| Cheek puff fires randomly | Too sensitive | Add dead zone, lower multiplier |
| Tongue doesn't register | Threshold too high | Lower tongue sensitivity, ensure good light |
| Head rotation too extreme | Multiplier too high | Lower rotation multiplier |
| Tracking lag behind movement | Too much smoothing | Reduce smoothing value |
| Gaze feels unnatural | Sensitivity wrong direction | Adjust gaze range scaling |
| Model looks dead between words | Blendshape ranges too narrow | Increase output range / ceiling |
