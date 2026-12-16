---
title: "Chatbots"
description: "Chat commands, timers and moderation for VTubers. Why Streamer.bot on your own PC beats cloud bots, and when a cloud bot is still useful."
weight: 940
---
A chatbot answers commands, posts timers and moderates your chat. **Run it on your own PC with [Streamer.bot](/streaming/streamerbot/).** It's free, works on Twitch, YouTube and Kick at once, and can also trigger alerts, OBS and your avatar, which no cloud bot can do. Why local matters: [Run it on your own PC](/streaming/#run-it-on-your-own-pc).

## Options

| Bot | Platforms | Runs on | Notes |
|-----|-----------|---------|-------|
| **[Streamer.bot](/streaming/streamerbot/)** | Twitch, YouTube, Kick | Your PC | **Recommended.** Commands, timers, alerts, OBS and avatar control in one app |
| **[SAMMI](/streaming/sammi/)** | Twitch, YouTube | Your PC | Visual alternative to Streamer.bot |
| Nightbot | Twitch, YouTube | Cloud | Simple, runs while you're offline |
| Fossabot | Twitch | Cloud | Advanced command logic, strong spam filters |
| StreamElements | Twitch, YouTube | Cloud | Bundled with the SE platform |

## What to set up

- **Commands:** `!model`, `!socials`, `!discord`. In Streamer.bot: **Commands → Add**, then attach an action that sends a chat message. Use `%user%` and `%input0%` for the sender and their first word.
- **Timers:** post a message every 20–30 minutes (Streamer.bot: **Settings → Timed Actions**). Keep them rare.
- **Moderation:** filters for links, caps, repeated messages and spam phrases, with permissions for mods, VIPs and subs.
- **Multistream:** one command answers on whichever platform it was asked. See [Multistreaming](/streaming/multistreaming/).

```
!model   →  "Model art by @artist, rigging by @rigger ♡"
!hug     →  "%user% hugs %input0%!"
```

## When a cloud bot still helps

A local bot only runs while your PC is on. If you want **spam filtering while you're offline**, add one free cloud bot (Nightbot or Fossabot) **as a moderator only**: links, caps and spam phrases, no commands. Keep everything else in Streamer.bot so your commands and alerts live in one place you control.
