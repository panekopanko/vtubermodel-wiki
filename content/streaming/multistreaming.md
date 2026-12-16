---
title: "Multistreaming"
seoTitle: "Multistreaming for VTubers: Aitum Multistream + Streamer.bot"
description: "Stream to Twitch, YouTube, Kick and TikTok at once from your own PC with the free Aitum Multistream OBS plugin, and run chat and alerts for every platform in Streamer.bot."
weight: 910
aliases: ["/streaming/restream/"]
---
Stream to several platforms at once **from your own PC**, with no subscription and no middleman:

- **[Aitum Multistream](https://obsproject.com/forum/resources/aitum-multistream.1991/)** sends your stream from OBS straight to every platform.
- **[Streamer.bot](/streaming/streamerbot/)** handles chat, commands and alerts for all of them in one place.

Both are free. Aitum Multistream is open source ([GitHub](https://github.com/Aitum/obs-aitum-multistream)).

## Why not Restream?

Restream-style services take your stream, re-encode it on their servers and forward it. That means:

- **A monthly fee** once you want more than two channels or no watermark
- **Lower quality:** your video is compressed twice
- **More delay:** the extra hop adds seconds of latency
- **Dependence:** if their servers go down, change prices or close your account, your whole stream stops

Sending the streams yourself avoids all four. The only cost is **upload bandwidth**, because your PC sends one stream per platform.

```
Restream:  OBS → Restream servers → Twitch, YouTube, Kick…
Aitum:     OBS → Twitch
               → YouTube
               → Kick
```

## Aitum Multistream

A plugin for OBS 30 or newer, on Windows, macOS and Linux.

1. Download it from the [OBS forum page](https://obsproject.com/forum/resources/aitum-multistream.1991/) and install it, then restart OBS.
2. Open the **Multistream** dock (Docks menu if it doesn't appear).
3. Your normal OBS stream (Settings → Stream) is the main output. Add an output for each extra platform with its server and stream key.
4. Start the main stream and the extra outputs from the dock.

**Vertical streams:** with [Aitum Vertical](https://obsproject.com/forum/resources/aitum-vertical.1715/), you can send a separate 9:16 canvas to TikTok or YouTube Shorts and control it from the same dock.

### Upload bandwidth

Add up the bitrate of every output and keep the total under about **75% of your upload speed** (test it at a speed-test site).

| Outputs | Example | Upload needed |
|---------|---------|---------------|
| 2 | Twitch 6000 + YouTube 6000 kbps | ~16 Mbps |
| 3 | + Kick 6000 kbps | ~24 Mbps |
| 3 + vertical | + TikTok 3000 kbps | ~28 Mbps |

If your upload can't handle it, lower the bitrate on the less important platforms. Extra outputs also add encoder load, so watch OBS's stats for skipped frames.

## Streamer.bot for every chat

Streamer.bot connects to **Twitch, YouTube and Kick at the same time**, so one set of actions covers every platform:

- Chat commands (`!model`, `!socials`) that answer on whichever platform asked
- Alerts for follows, subs, Super Chats, raids and Kicks
- Moderation, timers, and anything that touches OBS or your avatar ([VTube Studio, Warudo](/streaming/streamerbot/))

To read all chats in one window or on stream, use [swolekat's Chaterator](https://github.com/swolekat/chaterator) or a Streamer.bot chat overlay.

## Before you multistream

- **Check your agreements.** Some platform contracts (partner programmes, sponsorships) restrict simulcasting. Read yours first.
- **Pick a home.** Viewers split across platforms, so tell people where you'd like them to follow, and treat that chat first.
