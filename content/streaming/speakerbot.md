---
title: "Speaker.bot"
description: "Text-to-speech for VTuber streams with Speaker.bot and Streamer.bot: local voices, DECtalk for the funny robot voice, queues and audio routing."
weight: 970
---
[Speaker.bot](https://speaker.bot) is a text-to-speech application designed for streams. It manages a TTS queue, supports multiple voice engines, and integrates tightly with Streamer.bot. Viewers can redeem TTS via channel points, chat commands, or donations and hear their message read aloud through your stream audio.

---

## How it works

Speaker.bot receives text (from Streamer.bot, directly from chat, or via API), queues it, and synthesizes speech through a configured voice engine. Messages play through a configurable audio output: typically routed into your stream mix via a virtual audio cable.

---

## Voice engines

| Engine | Runs on | Notes |
|--------|---------|-------|
| **Windows SAPI** | Your PC | Built-in Windows voices. Free, works offline, nobody can take it away |
| **DECtalk** | Your PC | The classic 90s robot voice. Free and very funny. See [below](#dectalk-the-funny-one) |
| Azure | Cloud | Neural voices, free tier, needs an account and key |
| Amazon Polly | Cloud | Wide voice selection, pay per use |
| Google Cloud TTS | Cloud | Natural voices, free tier |
| ElevenLabs | Cloud | AI voices, subscription |
| TikTok TTS | Cloud | Unofficial, can stop working at any time |

**Start with a local voice.** Cloud voices sound smoother, but they need accounts and keys, can start charging, and stop working when the service changes. See [Run it on your own PC](/streaming/#run-it-on-your-own-pc).

## DECtalk: the funny one

panko's pick. [DECtalk](https://github.com/dectalk/dectalk) is the robotic speech synthesizer from the 80s and 90s, famous from the Moonbase Alpha memes. Chat will abuse it, and that's the point. You can try it in the browser at [webspeak.terminal.ink](https://webspeak.terminal.ink/) first.

### Install

1. Download **vs6.zip** from the [DECtalk releases](https://github.com/dectalk/dectalk/releases). It's the Windows build that includes `say.exe`, the command-line tool.
2. Unzip all of it to `C:\DECtalk`. Keep the DLLs and `dic` files next to `say.exe`.
3. Test it in a command prompt there: `say.exe "hello chat"`.

### Hook it up to Streamer.bot

Make an action on your TTS redeem or command with one **Execute C# Code** sub-action. It turns the message into a WAV file and plays it through Streamer.bot's sound output:

```csharp
using System.Diagnostics;

public class CPHInline
{
    public bool Execute()
    {
        CPH.TryGetArg("rawInput", out string text);
        if (string.IsNullOrWhiteSpace(text)) return false;

        // Quotes and backslashes could pass extra options to say.exe
        text = text.Replace("\"", "").Replace("\\", "");
        if (text.Length > 250) text = text.Substring(0, 250);

        var p = Process.Start(new ProcessStartInfo {
            FileName = @"C:\DECtalk\say.exe",
            Arguments = "-w \"C:\\DECtalk\\tts.wav\" \"" + text + "\"",
            WorkingDirectory = @"C:\DECtalk",
            UseShellExecute = false,
            CreateNoWindow = true
        });
        p.WaitForExit(15000);

        CPH.PlaySound(@"C:\DECtalk\tts.wav", 1.0f, true);
        return true;
    }
}
```

Put the action in a **blocking queue** so messages play one at a time. Otherwise two redeems overwrite each other's file.

### Voices and chaos

Viewers can put DECtalk commands in square brackets: `[:nh]` switches to the voice Harry, `[:nb]` to Betty and `[:nk]` to Kit (Paul is the default), and phoneme commands make it sing. That's most of the fun. If it gets out of hand, add `.Replace("[", "")` to strip commands, or lower the length limit.

## Queue management

- Messages queue and play in order
- Skip the current message manually or via hotkey
- Mute/unmute the queue
- Per-user voice assignment: give specific users or VIPs a different voice
- Blacklist words, patterns, or users
- Minimum/maximum message length limits
- Cooldown per user

---

## Streamer.bot integration

Speaker.bot connects to Streamer.bot and exposes itself as an integration. From Streamer.bot actions, you can:

- **Speak**: add text to the TTS queue
- **Speak immediately**: skip queue and play now
- **Skip**: skip current item
- **Clear queue**: wipe all pending items
- **Pause/resume**: hold the queue

This lets you trigger TTS from any Streamer.bot event: channel points, donations, subs, specific chat commands.

```
Channel point redeem "TTS"
    → Streamer.bot: speak "{user} says: {input}"
```

---

## Audio routing

Speaker.bot (or Streamer.bot's sound output, for DECtalk) plays to a selected audio device. For streaming, route it through a **virtual audio cable** (e.g. VB-Cable) so it appears as a separate OBS audio source: this lets you control its volume, add a compressor, and keep it out of your mic channel.

1. Install VB-Cable
2. Set Speaker.bot output device to VB-Cable Input
3. Add VB-Cable Output as an audio source in OBS
4. Put that source in your **Audio** building-block scene ([scene workflow](/streaming/obs-settings/#scene-workflow-build-once-reuse-everywhere)), then adjust volume and filters

---

## Getting started

1. Download from [speaker.bot](https://speaker.bot)
2. Pick a voice: a Windows SAPI voice to start, or [DECtalk](#dectalk-the-funny-one) for chaos
3. Connect to Streamer.bot in Settings → Integrations
4. In Streamer.bot: add a "Speak" sub-action to a channel point or chat command action
5. Test with a manual trigger

---
