---
title: "SAMMI"
description: "SAMMI (formerly LioranBoard) is a stream automation tool that reacts to stream events: channel point redeems, subscriptions, follows, chat commands,…"
weight: 950
---
[SAMMI](https://sammi.solutions) (formerly LioranBoard) is a stream automation tool that reacts to stream events. Channel point redeems, subscriptions, follows, chat commands, donations, and more, and fires actions in response: OBS scene switches, playing sounds, sending chat messages, triggering Warudo/VTube Studio effects, and anything reachable via WebSocket or HTTP.

SAMMI is particularly popular with VTubers for its deep integration with avatar software and its visual button/deck interface.

---

## How it works

You build **decks** of **buttons**. Each button contains a sequence of **commands** that run when the button is triggered. Buttons can be triggered manually, by stream events, on a timer, or by other buttons.

```
[Event: Channel Point Redeem "Bonk"]
    → Play sound: bonk.mp3
    → Send WebSocket to VTube Studio: trigger hotkey "Bonk"
    → Send chat message: "bonk!"
    → Wait 500ms
    → Send WebSocket to VTube Studio: trigger hotkey "Recover"
```

---

## Core concepts

**Decks**: collections of buttons, like tabs. Organize by event type or scene.

**Buttons**: the unit of automation. Has a trigger (what starts it) and a command list (what it does).

**Variables**: store values between commands. SAMMI has global and local variable scopes. Used for counters, queues, cooldowns.

**Extensions**: community-built plugins that add new commands. Available at [sammi.solutions/extensions](https://sammi.solutions/extensions). Cover things like MIDI, TikTok, VNyan, VLC, and more.

**Stacks**: run buttons in sequence with queuing. Prevents two triggers firing the same button simultaneously.

---

## Integrations

| Integration | What it does |
|-------------|-------------|
| OBS WebSocket | Scene switching, source toggles, recording control |
| VTube Studio | Trigger hotkeys, set parameters, load expressions |
| Twitch | Channel points, subscriptions, bits, raids, chat |
| YouTube | Superchats, memberships, chat |
| TikTok | Gifts, subscriptions, chat (via Tikfinity) |
| StreamElements | Tip events |
| Streamlabs | Alert events |
| HTTP/WebSocket | Anything with an API |

---

## Extensions worth knowing

| Extension | What it does |
|-----------|-------------|
| [VNyan Extension](https://github.com/swolekat/VNyan-SAMMI-Extension) | Send triggers and set values in VNyan avatar software |
| [VLC Extension](https://github.com/swolekat/VLC-SAMMI-Extension) | Show current song from VLC, playback controls |
| [TikTok Extension](https://github.com/swolekat/TikTok-SAMMI-Extension) | Receive TikTok chat, gifts, subs (requires Tikfinity) |
| [SAMMI-Elements](https://github.com/swolekat/SAMMI-Elements) | Run StreamElements widgets locally through SAMMI |

See [swolekat's tools](/streaming/swolekat/) for more SAMMI extensions.

---

## Getting started

1. Download SAMMI from [sammi.solutions](https://sammi.solutions)
2. Install the **SAMMI Bridge** browser source in OBS: this is how SAMMI communicates with OBS
3. Connect your Twitch/YouTube account in Settings
4. Create a deck, add a button, add a trigger (e.g. Channel Point), add commands
5. Test the button manually by clicking it in the deck view

---

## Deck stats tool

Before migrating between SAMMI versions or cleaning up decks, run your `.deck` file through [sammi-deck-stats](https://swolekat.github.io/sammi-deck-stats/) to see which commands and extensions you're actually using.

---
