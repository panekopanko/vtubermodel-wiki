---
title: "Streamer.bot"
description: "Streamer.bot is stream event automation software. It listens to events from Twitch, YouTube, and other platforms: subs, channel points, raids, chat…"
weight: 960
---
[Streamer.bot](https://streamer.bot) is stream event automation software. It listens to events from Twitch, YouTube and Kick at the same time (subs, channel points, raids, chat commands, donations) and runs actions in response. Actions can do almost anything: play sounds, change OBS scenes, trigger VTube Studio expressions, send WebSocket messages to Warudo, call HTTP APIs, run C# code.

It pairs with [Speaker.bot](/streaming/speakerbot/) for TTS and with SAMMI for teams that want both tools.

---

## How it works

**Actions** are the unit of automation. Each action has:
- A **trigger**: what starts it (chat command, channel point, sub, timer, etc.)
- A **sub-action list**: the sequence of things it does

```
Trigger: Channel Point "Bonk"
    Sub-actions:
        → Play sound: bonk.wav
        → Execute C# code: custom bonk logic
        → WebSocket send to Warudo: { "trigger": "bonk" }
        → Delay: 1000ms
        → WebSocket send to Warudo: { "trigger": "recover" }
```

---

## Core features

**Multi-platform**: Twitch, YouTube, Trovo, and others in one tool.

**C# inline scripting**: write arbitrary C# inside sub-actions for logic that doesn't fit the built-in command set.

**WebSocket server**: other apps connect to Streamer.bot and send/receive events. Used by Warudo, VTube Studio integrations, custom overlays.

**WebSocket client**: Streamer.bot connects out to other apps (Warudo, SAMMI, custom tools).

**HTTP server**: trigger actions via GET/POST requests. Useful for StreamElements custom code, Crowd Control, or any web tool.

**Groups & queues**: run actions in sequence, prevent double-firing, limit concurrent executions.

**Variables**: global and action-scoped. Persist between triggers for counters, cooldowns, and state.

---

## Common triggers

| Trigger | Notes |
|---------|-------|
| Chat command | `!command` style, with argument parsing |
| Channel point redeem | Full redemption data (user, input text) |
| Subscription / resub | Tier, streak, message |
| Bits / Cheers | Amount thresholds |
| Raid | Viewer count |
| Follow | Rate-limit carefully: follow-bots exist |
| Timer | Interval or cron-style |
| WebSocket message | Receive from external apps |
| HTTP GET/POST | Incoming webhook |
| Streamlabs / StreamElements | Donation events |

---

## Warudo integration

Warudo can listen to Streamer.bot via WebSocket. In Warudo, add a **Streamer.bot** integration node in blueprints, or use the raw WebSocket listener.

```
Viewer redeems "Confetti"
    → Streamer.bot fires action
    → WebSocket message to Warudo
    → Blueprint: spawn particle effect + play sound
```

See [Warudo: Expressions & Toggles](/warudo/expressions-toggles/) for blueprint setup.

---

## VTube Studio integration

Streamer.bot has a built-in VTube Studio integration. Connect once in Settings → Integrations → VTube Studio.

Available sub-actions:
- Trigger hotkey by name or ID
- Set parameter value
- Move model
- Load item scene

---

## Stream Deck integration

The Streamer.bot Stream Deck plugin lets physical buttons fire Streamer.bot actions directly.

```
Stream Deck button → Streamer.bot action → chain of effects
```

Useful for manually firing things like raid intros, game transitions, or alert tests.

---

## Getting started

1. Download from [streamer.bot](https://streamer.bot): Windows only
2. Connect Twitch/YouTube account in Settings
3. Go to Actions → create a new action
4. Add a trigger and sub-actions
5. Test using the Test button in the action, or fire the trigger live

---
