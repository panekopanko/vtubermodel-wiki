---
title: "OBS Settings, Spout2 & Audio Sync"
seoTitle: "OBS for VTubers: Spout2 Capture, Settings & Mic Sync"
description: "OBS for 2D and 3D VTubers: Spout2 capture, building-block scenes, encoder settings, mic sync, recording and why to stream on Ethernet."
weight: 900
---
The same OBS setup works whether your model is Live2D or 3D. Your VTuber app renders the avatar, Spout2 hands it to OBS with a transparent background, and OBS does the rest.

## Spout2: get your avatar into OBS

Spout shares video between apps on the same PC through GPU memory: no encoding, no added latency, real transparency, no green screen. Install the free **[OBS Spout2 plugin](https://github.com/off-world-live/obs-spout2-plugin)** (installer on the Releases page) and restart OBS.

### 1. Turn on Spout output in your app

| App | Model | Where |
|-----|-------|-------|
| [VTube Studio](/live2d/vtubestudio/) | Live2D | Settings → enable **Spout2** output |
| VSeeFace | VRM | Settings → enable **Spout2** output |
| VNyan | VRM | Settings → output → **Spout2** |
| [Warudo](/warudo/streaming/) | VRM / Warudo SDK | Camera asset → output → enable **Spout**, with alpha on |

Give the sender a clear name if the app allows it (e.g. `Avatar`).

### 2. Capture it in OBS

1. Add Source → **Spout2 Capture**
2. Pick your app's sender from the dropdown
3. Set **Composite Mode** to **Premultiplied Alpha**. If you see a dark fringe around the model, try Straight Alpha.

On **macOS** there's no Spout. Use the app's **Syphon** output with OBS's built-in **Syphon Client** source; it works the same way.

### Spout vs the alternatives

| Method | Latency | Transparency | Use when |
|--------|---------|-------------|----------|
| **Spout2** | ~0 | Native alpha | Always, on Windows |
| NDI | 1–3 frames | Yes | The avatar runs on a second PC |
| Game/Window Capture | ~1 frame | Chroma key or "allow transparency" | Spout isn't available |
| Virtual camera | ~1 frame | Usually none | Calls (Discord, Zoom), not OBS |

## Output and video settings

**Always stream on Ethernet.** Wi-Fi drops packets and spikes in latency, which shows up as dropped frames and disconnects, however fast your speed test looks. Plug in a cable.

Run **Tools → Auto-Configuration** (it includes a bandwidth test) first, then adjust:

| Setting | Recommended | Notes |
|---------|------------|-------|
| Encoder | NVENC / AMF / QuickSync | Hardware encoding leaves CPU for tracking |
| Rate control | CBR | |
| Bitrate | 6000 kbps (Twitch), 8000–16000 (YouTube) | Check platform limits |
| Keyframe interval | 2 s | Required by most platforms |
| Preset | P6/P7 (NVENC), Quality (AMF) | |
| B-frames | 2 | NVENC |
| Resolution | 1920×1080 base and output (1280×720 on weaker PCs) | Lanczos downscale |
| FPS | 60, or 30 if the PC struggles | |
| Audio | 48 kHz, stereo, 160–320 kbps | |

## Mic sync

Tracking and rendering take time, so your avatar's mouth moves after your voice. Delay the mic to match:

1. Mixer → right-click your mic → **Advanced Audio Properties** → **Sync Offset**
2. Start at **100 ms**
3. Record a clip of a sharp "P" or a finger snap, compare waveform and lips in a video editor, and adjust

| Setup | Typical offset |
|-------|---------------|
| Webcam tracking (VTube Studio, VSeeFace, Warudo) | 80–150 ms |
| iPhone tracking (VBridger, iFacialMocap) | 50–100 ms |

Recalibrate whenever you change tracking software or hardware.

## Scene workflow: build once, reuse everywhere

Don't rebuild the same sources in every scene. Make small **building-block scenes** that each hold one kind of thing, then add those scenes as sources inside your **main scenes**. OBS lets you add any scene to another scene: **Sources → + → Scene**.

If something gets reused, it lives in one building block. Move the model or change a chat colour there, and every main scene updates.

### Building blocks

| Scene | Contains |
|-------|----------|
| **VTuber** | Just the model: the Spout2 capture from your VTuber app |
| **Audio** | Just audio: mic, desktop audio, music, alert sounds |
| **Chat** | Just chat: chat box, chat overlay |
| **Game** | Game capture |
| **Overlays & Redeems** | Alerts, channel point redeems, on-screen games (T.I.T.S. etc.) |
| **Background** | Background image, video or 3D room |
| **Browser** | Window or browser capture, for reacting to videos and showing sites |
| **Handcam** | Your hand camera |

Give them a prefix, such as `_VTuber` or `[B] Chat`, so they sort together and you never cut to one by accident.

### Main scenes

These are the scenes you actually go live with. Each one is just a stack of building blocks:

| Main scene | Building blocks (top to bottom) |
|------------|---------------------------------|
| **Just Chatting** | Overlays & Redeems, Chat, VTuber, Browser *(when reacting)*, Background, Audio |
| **Gaming** | Overlays & Redeems, Chat, VTuber, Handcam *(optional)*, Game, Audio |
| **Starting Soon** | Overlays & Redeems, Chat, Background, Audio |
| **BRB** | Overlays & Redeems, Chat, Background, Audio |

Resize or crop a building block inside each main scene (a smaller model in Gaming, for example) without touching the original.

### Why it's better

- **Less to manage:** each source exists once, so a change is made once.
- **Less work for your PC:** every browser source runs its own small web browser. Built once and reused, chat and alerts load one browser each instead of one per scene. Same for captures and cameras.
- **No surprises:** alerts, redeems and audio work in every scene, because every scene contains the same blocks.
- **Cleaner audio:** each mic and audio source appears once in the mixer, with one set of filters.

Use **Studio Mode** to preview a scene before cutting to it.

## Recording content

For VODs, clips and YouTube edits, a normal OBS recording (**Start Recording**) of your main scene is enough. Record while you stream and you get both at once.

### Recording sources separately

[Source Record](https://obsproject.com/forum/resources/source-record.1285/) by exeldro ([GitHub](https://github.com/exeldro/obs-source-record)) adds a **Source Record** filter to any source or scene. Each one records to its own file, with its own settings, while you stream or record as normal.

Put it on your building-block scenes and you get the **VTuber**, **Game** and **Audio** layers as separate files, so an editor can move, resize or cut each one later.

**Only if you have a good PC.** Every extra recording is another video encode running at the same time as your stream, and it adds up fast. panko doesn't bother: one normal recording is enough for most content.

### Recording with transparency

To record just your model with a transparent background (for edits, shorts and collabs), record the **VTuber** building block on its own. Regular MP4 recordings throw the transparency away, so you need a recording format that keeps it. This video walks through a setup that keeps the files small:

{{< video id="3FKUXgh2s_Q" title="Record transparent videos in OBS: smaller files, same transparency" author="Pandoramonium" authorUrl="https://www.youtube.com/@pandoramonium" >}}

**The recording settings from the video.** In **Settings → Output**, set Output Mode to **Advanced**. On the **Recording** tab, set Type to **Custom Output (FFmpeg)**, record to **WebM** with the **VP9** encoder (`libvpx-vp9`), and paste this into the video encoder settings:

```
b:v=0 crf=16 deadline=rt cpu-used=6 row-mt=1 tile-columns=2 tile-rows=1 threads=0 lag-in-frames=0 auto-alt-ref=0 error-resilient=1 aq-mode=0
```

`crf=16` controls quality: lower is better and bigger. `deadline=rt` and `cpu-used=6` keep it fast enough to record live.

**Converting for your editor.** Many editors don't handle transparent WebM, so convert to ProRes 4444 MOV with [FFmpeg](https://ffmpeg.org/download.html):

```
# Whole file, WebM to MOV
ffmpeg -i input.webm -c:v prores_ks -profile:v 4 -pix_fmt yuva444p10le -c:a aac -b:a 192k output.mov

# A clip from 1:23:45 to 1:25:50, to MOV
ffmpeg -i input.webm -ss 01:23:45 -to 01:25:50 -c:v prores_ks -profile:v 4 -pix_fmt yuva444p10le -c:a aac -b:a 192k clip.mov

# A clip, staying WebM (fast, no re-encode)
ffmpeg -ss 01:23:45 -to 01:25:50 -i input.webm -c copy temp.webm
```

Leave off `-to` to clip to the end of the file. If a converted MOV comes out with a **black background**, FFmpeg's built-in VP9 decoder dropped the transparency: add `-c:v libvpx-vp9` before `-i` (e.g. `ffmpeg -c:v libvpx-vp9 -i input.webm …`).

## Useful plugins

| Plugin | What it does |
|--------|-------------|
| **obs-spout2-plugin** | Spout2 capture and output |
| **Move Transition** | Animated moves between scenes |
| **Source Record** | Record a single source or scene to its own file ([see above](#recording-sources-separately)) |
| **Source Clone** | A reused source with different filters per scene. Building-block scenes cover everything else. |
| **Advanced Scene Switcher** | Switch scenes automatically on conditions |
| **obs-websocket** | Built into OBS 28+. Lets Stream Deck, Streamer.bot and SAMMI control OBS. |
