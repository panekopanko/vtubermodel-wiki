---
title: "Fuji Reactive"
description: "Fuji Reactive is a Discord-integrated PNG overlay for stream. It connects to your Discord voice channel, detects who's speaking, and displays each…"
weight: 270
aliases: ["/streaming/fuji-reactive/"]
---
Fuji Reactive is a Discord voice overlay for OBS. It sees who's in your voice channel and shows each person's PNG, switching it to the talking image when they speak. Guests don't need VTube Studio or face tracking, just their PNGs. It's good for collabs and podcast-style streams.

It's **PNG only**. For a mic-reactive Live2D model, use VTube Studio's mic mode. For solo PNGtubing, use [veadotube mini](/pngtuber/).

## Setup

1. Download Fuji Reactive (itch.io or GitHub) and connect your Discord account.
2. Join a voice channel. Each person links their idle and talking PNGs to their profile.
3. In OBS, add a **Browser Source**:

| Setting | Value |
|---------|-------|
| URL | Fuji's local URL (usually `http://localhost:3000`) |
| Width / height | Your canvas size |
| FPS | 60 |
| Custom CSS | `body { background: transparent !important; }` |
