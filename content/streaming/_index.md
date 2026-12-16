---
title: "Streaming & Software"
seoTitle: "VTuber Streaming Setup: OBS, Spout2 & Filters"
description: "VTuber streaming setup that runs on your own PC: OBS and Spout2, Aitum Multistream, Streamer.bot, filters and Stream Deck."
weight: 890
---
OBS, overlays, automation, chatbots and hardware for VTuber streams.

{{< hub "streaming" >}}

## Quick reference

- **Spout2** sends your avatar from VTube Studio, VSeeFace, VNyan or Warudo to OBS with no lag and full transparency. Same setup for 2D and 3D. Use it instead of window capture.
- **Scenes:** build small reusable scenes (VTuber, Audio, Chat, Game, Overlays…) and stack them into your main scenes. See [Scene workflow](/streaming/obs-settings/#scene-workflow-build-once-reuse-everywhere).
- **Ethernet:** always stream with a cable plugged in, never on Wi-Fi.
- **Mic sync:** delay audio 80–150 ms in OBS so your voice lines up with the avatar's mouth.
- **Stream Deck:** the 15-key MK.2 is enough for expressions, scenes and props.
- **Bots and alerts:** [Streamer.bot](/streaming/streamerbot/) does chat commands, alerts and avatar triggers for Twitch, YouTube and Kick, all on your PC.
- **Multistreaming:** [Aitum Multistream](/streaming/multistreaming/) sends OBS to every platform directly, with no Restream subscription.

## Run it on your own PC

Every cloud service in your setup is a company you depend on to go live. Alert sites, chatbots and restreaming services have shut down, been bought, put features behind subscriptions, changed their terms, or simply gone down in the middle of streams. When that happens, your alerts break or your stream stops, and there's nothing you can do about it.

Tools that run on your own PC don't have that problem:

- **They keep working.** A local app does the same thing tomorrow as today. Nobody can remove a feature, raise the price or close your account.
- **They're faster.** Alerts and avatar triggers fire instantly instead of travelling to a server and back.
- **Your data stays yours.** Your commands, alerts, sounds and settings are files on your drive. Back them up and move them to a new PC.
- **One place for everything.** One app can react to chat on every platform and control OBS and your avatar together.
- **They're free.** OBS, Aitum Multistream and Streamer.bot cost nothing.

The local setup this wiki recommends:

| Job | Local tool | Instead of |
|-----|-----------|-----------|
| Streaming and scenes | OBS | Browser-based studios |
| Multistreaming | [Aitum Multistream](/streaming/multistreaming/) | Restream |
| Chat commands, alerts, automation | [Streamer.bot](/streaming/streamerbot/) (or [SAMMI](/streaming/sammi/)) | Nightbot, StreamElements, Streamlabs |
| Avatar into OBS | [Spout2](/streaming/obs-settings/) | Window capture, virtual camera |
| Text-to-speech | [Speaker.bot](/streaming/speakerbot/) | Cloud TTS widgets |

**The tradeoffs:** local tools only run while your PC is on, so there's no auto-moderation while you're offline. They also take an evening to set up instead of five minutes, and you have to keep your own backups. If you want a safety net, keep one free cloud bot as a moderator only, and run everything else locally.
