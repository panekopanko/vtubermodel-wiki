---
title: "SlimeVR Body Trackers"
description: "SlimeVR is an open-source full-body tracking system using IMU sensors worn on the body. It connects over WiFi and outputs pose data via VMC Protocol or…"
weight: 540
---
SlimeVR is an open-source full-body tracking system using IMU sensors worn on the body. It connects over WiFi and outputs pose data via VMC Protocol or SteamVR, making it compatible with Warudo, VSeeFace, and VRChat.

---

## How it works

Each SlimeVR tracker is a small wireless unit containing an IMU (inertial measurement unit): an accelerometer + gyroscope that measures rotation in 3D space. The trackers send data to the SlimeVR server on your PC, which reconstructs your full body pose using inverse kinematics.

Trackers measure **rotation only**: no GPS or optical positioning. The PC software infers position from rotation + body proportions.

---

## Tracker placement

Minimum viable (lower body):

| Tracker | Placement |
|---------|----------|
| 1 | Lower back / hips |
| 2 | Left thigh |
| 3 | Right thigh |
| 4 | Left ankle |
| 5 | Right ankle |

Extension set (upper body):

| Tracker | Placement |
|---------|----------|
| 6 | Chest |
| 7 | Left upper arm |
| 8 | Right upper arm |
| 9 | Left wrist (+ hand tracking) |
| 10 | Right wrist |
| 11 | Left foot (toe direction) |
| 12 | Right foot |

For VTuber streaming, **5 trackers (hips + legs)** gives hip sway and leg movement. **6+ trackers** adds chest and arm tracking.

---

## Hardware options

### Butterfly Trackers (new generation)

SlimeVR's latest tracker hardware: lighter, longer battery life, and WiFi-free. Uses a USB dongle instead of your home WiFi network, which removes a major source of connectivity issues from the original design.

- **Weight:** ~10g per tracker (vs ~50g for v1.2)
- **Battery life:** 48+ hours
- **Connection:** 2.4GHz proprietary via dongle. No WiFi needed
- **Dongle:** one dongle handles up to 10 trackers
- **Price:** ~$279 for a 6-tracker starter bundle (Crowd Supply)

The Butterfly Trackers are the recommended choice for new buyers. [Crowd Supply campaign page](https://www.crowdsupply.com/slimevr/slimevr-butterfly-trackers)

### SlimeVR v1.2 (original)

The previous generation: still widely used and fully supported. Heavier and WiFi-dependent, but available on the [SlimeVR shop](https://shop.slimevr.dev) and cheaper secondhand.

- **Weight:** ~50g per tracker
- **Battery life:** ~20 hours
- **Connection:** WiFi (same network as PC required)
- **Price:** ~$219 for a 5-tracker set

### OpenPaw Labs DIY build (easy and affordable)

The easiest way to build your own. [OpenPaw Labs' DIY SlimeVR Trackers](https://docs.openpawlabs.com/projects/bb-lsm6dsv) uses their ready-made LSM6DSV boards, so you 3D print the cases, add batteries and screws, and follow step-by-step guides. No soldering step is listed.

- **Build:** about 9 hours of printing, then under an hour of assembly for the trackers and charging dock
- **Straps:** mounts for third-party straps, or optional DIY straps
- **Setup:** one-time SlimeVR and VRChat setup, covered in the guide
- **Need:** access to a 3D printer

A good middle ground: much cheaper than buying a set, much easier than Smol Slimes.

### Smol Slimes (DIY)

Community-designed DIY trackers using the ICM-45686 IMU: smaller and lighter than the original DIY design, with better drift resistance. Require soldering and firmware flashing.

**Components per tracker:**
- ICM-45686 IMU (recommended for best performance)
- Microcontroller
- 401230 3.7V 110mAh battery (~40–60 hours per charge)
- Case (3D printable)

**Sets:**

| Set | IMUs | Use case |
|-----|------|---------|
| Lower-Body | 5 | Hips + legs, casual VR |
| Core Set | 6 | Adds stability for seated/prone |
| Enhanced Core | 8 | Adds foot movement |
| Full-Body | 10 | Independent elbow tracking |
| Deluxe | 16 | Full motion capture |

One dongle handles up to 10 trackers (8 recommended per receiver). Use the [Smol Slimes DIY cost calculator](https://docs.slimevr.dev/smol-slimes/hardware/smol-diy-set-cost-calculator.html) to price out a set with current component costs and shipping.

> DIY requires soldering, firmware flashing, and calibration. Not plug-and-play, but significantly cheaper per tracker.

### IMU sensor quality

| Sensor | Drift resistance | Notes |
|--------|----------------|-------|
| ICM-45686 | Excellent | Recommended for Smol Slimes DIY |
| ICM-42688-P | Excellent | Used in Butterfly Trackers |
| BNO085 | Good | Used in SlimeVR v1.2 |
| MPU-6050 | Poor | Cheap, drifts quickly: avoid |
| LSM6DSV | Good | OpenPaw Labs DIY boards |
| BMI160 | Medium | Budget option |

---

## Tracker comparison

| | Butterfly | SlimeVR v1.2 | HaritoraX 2 | Vive Trackers | Sony Mocopi |
|---|---|---|---|---|---|
| **Weight** | 6× 10g | 5× 50g | 6× 17g | 3× 75g | 6× 8g |
| **Battery** | 48+ h | 20 h | 50 h | 7.5 h | 10 h |
| **Connection** | 2.4GHz dongle | WiFi | BT / dongle | SteamVR Lighthouse | Bluetooth |
| **Occlusion issues** | No | No | No | Yes | No |
| **Precision** | 1–5 cm | 1–5 cm | 1–10 cm | < 1 mm | 1–20 cm |
| **Update rate** | 100–200 Hz | 100 Hz | 50–100 Hz | 90–144 Hz | 50 Hz |
| **Open source** | SW + HW | SW + HW | No | No | No |
| **Price** | ~$279 | ~$219 | ~$299 | $390 + ~$400 base stations | ~$450 |

> Precision figures for SlimeVR and HaritoraX depend on your setup, body plane, and spine flexibility. Lighthouse optical tracking is more precise but requires a large room setup and base station hardware.

---

## Software setup

### Installation

1. Download [SlimeVR Server](https://github.com/SlimeVR/SlimeVR-Server/releases) (Windows)
2. Install the SlimeVR driver for SteamVR if using VRChat

### First-time setup

1. Charge all trackers fully before first use
2. Connect trackers to the same WiFi network as your PC
3. Open SlimeVR Server: trackers should appear as they connect
4. Name each tracker by its position (Hip, Left Thigh, etc.)
5. Click **Mounting Calibration**: follow the on-screen instructions for each tracker mounting orientation

### Body proportions

SlimeVR needs your body measurements to calculate position from rotation correctly:

Settings → Body proportions → either:
- **Auto-calibration**: perform specific poses, the software measures automatically
- **Manual**: enter heights for legs, torso, arm segments

Accurate proportions = accurate IK. Spend time getting these right.

### Calibration (each session)

1. Stand upright in your tracking space
2. Perform the reset pose (arms straight down, feet shoulder-width)
3. Press **Reset** in SlimeVR (or bind to a hotkey)
4. For full reset: perform fast shakes of each tracker when prompted

Recalibrate if trackers drift (IK looks wrong) or after any tracker restarts.

---

## VMC Protocol output (for Warudo / VSeeFace)

SlimeVR can output body pose via VMC Protocol to any compatible app.

### In SlimeVR Server

Settings → VMC Protocol → enable VMC output → set port (default: **39539**)

### In Warudo

1. Assets → Add Asset → **VMC Receiver**
2. Set port to **39539** (match SlimeVR's output port)
3. Character → Body Tracking → assign VMC Receiver
4. Stand in T-pose → click **Calibrate**

### In VSeeFace

Settings → General → enable VMC receiver → set port to **39539**

---

## SteamVR output (for VRChat)

1. Install the SlimeVR SteamVR driver (separate download from SlimeVR GitHub)
2. SlimeVR trackers appear as virtual Vive Trackers in SteamVR
3. VRChat reads them natively as full-body tracking

---

## Drift and reset

IMU trackers drift over time: the sensor's rotation estimate slowly diverges from reality. This shows up as your hips rotating or shifting when you're standing still.

**Reduce drift:**
- Use higher-quality IMUs (BNO085, ICM-42688-P)
- Ensure trackers are secure and not vibrating loose
- Keep trackers away from strong magnetic fields (speakers, metal furniture)
- Restart trackers if drift becomes severe (they reset their reference frame)

**During a stream:**
- Bind a hotkey to **Quick Reset** (just resets yaw drift)
- Bind another to **Full Reset** (full reset including mounting angles)
- Quick reset can be done standing naturally: full reset requires the arms-down T-pose

---

## Common issues

| Problem | Fix |
|---------|-----|
| Trackers not appearing in server | Check WiFi: must be same network as PC; check firewall |
| Legs cross through floor | Re-run body proportions calibration |
| Hips drift sideways | Quick reset; check for magnetic interference |
| One leg spins out | That tracker needs reset; check mounting calibration |
| Trackers disconnect frequently | WiFi interference; move router closer or use 2.4GHz band |
| IK looks wrong after standing up | Re-run proportions auto-calibration |
| Arm tracking not smooth | Wrist trackers need tighter mounting; ensure no sleeve covering sensor |
