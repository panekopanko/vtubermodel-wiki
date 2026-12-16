---
title: "StreamElements"
description: "StreamElements is a streaming management platform covering overlays, alerts, a chatbot, tipping, loyalty points, and merch: all in one place. Everything…"
weight: 930
---
[StreamElements](https://streamelements.com) is a streaming management platform covering overlays, alerts, a chatbot, tipping, loyalty points, and merch. All in one place. Everything is cloud-hosted, so overlays load as browser sources in OBS without running local software.

> **Consider running it locally instead.** Cloud-hosted means your alerts depend on StreamElements' servers and terms. [Streamer.bot](/streaming/streamerbot/) does alerts, commands and loyalty points on your own PC. Keep SE for tipping if you like, since that needs a payment service anyway. See [Run it on your own PC](/streaming/#run-it-on-your-own-pc).

---

## Core features

| Feature | What it does |
|---------|-------------|
| **Overlays** | Browser-source overlays: alerts, chat box, event list, now playing |
| **Alerts** | Follow, sub, donation, raid, and cheer alert animations |
| **Bot** | Chat commands, timers, spam filters, loyalty point commands |
| **Tipping** | Donation page with tip goals, alerts, and custom amounts |
| **Loyalty (SE Points)** | Viewer point accumulation, channel point-style redeems |
| **Activity Feed** | Real-time event log on stream |
| **Merch** | Print-on-demand store connected to your channel |
| **Stream Stats** | Viewer counts, chat activity, session summaries |

---

## Overlays

Overlays are built in the SE overlay editor: a drag-and-drop web interface. Each overlay has a unique URL you paste into OBS as a browser source.

Built-in widgets include:
- Alert box (follows, subs, bits, raids, donations)
- Chat box
- Event list (last N events)
- Stream goal / subscriber goal
- Now playing (Spotify, Last.fm)
- Follower/subscriber count
- Custom HTML/CSS/JS widgets

### Custom widgets

SE supports fully custom widgets with HTML, CSS, and JavaScript. The community has built thousands: find them in the [SE Community Overlays](https://github.com/StreamElements/widgets) repository and on community sites.

[swolekat's SE widget collection](/streaming/swolekat/) includes interactive games, chat engagement tools, and VTuber-specific overlays.

---

## Alerts

Alerts fire on stream events and play an animation in the alert box browser source.

1. In SE dashboard → Overlays → create or edit an overlay
2. Add an Alert Box widget
3. Customize per-event (follow, sub, tier 2 sub, etc.): upload your own animation or use built-in themes
4. Copy the overlay URL into OBS as a browser source

---

## Chatbot

The SE bot joins your chat automatically when you log in. Configure it under **Bot → Commands**.

| Feature | Notes |
|---------|-------|
| Custom commands | Static responses, variables, user-level gating |
| Timers | Interval posts |
| Spam filters | Caps, symbols, links, known spam phrases |
| Loyalty commands | Points redemptions, gambling, !giveaway |
| Giveaways | Viewer-entry giveaway system |

---

## Tipping

StreamElements provides a hosted tip page (`streamelements.com/tip/yourname`). Tips fire alerts in your overlay. SE takes 0%: you keep everything minus payment processor fees.

---

## SE Points (loyalty system)

Viewers earn points by watching and chatting. You define redeems they can spend points on. Unlike Twitch Channel Points, SE Points work on YouTube too.

---

## SAMMI integration

[swolekat's SAMMI-Elements extension](https://github.com/swolekat/SAMMI-Elements) lets you run SE-style widgets locally through SAMMI without depending on SE's servers.

---
