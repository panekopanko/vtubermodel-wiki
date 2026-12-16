---
title: "Warudo Scripting 101"
description: "Warudo's scripting system lets you automate behaviors, react to events, and build custom interactions. There are two levels: Blueprints (visual node…"
weight: 830
---
Warudo's scripting system lets you automate behaviors, react to events, and build custom interactions. There are two levels: **Blueprints** (visual node graph, no code required) and **C# scripts** (custom plugins via the Warudo SDK).

---

## Blueprints

Blueprints are Warudo's visual scripting system. You connect nodes, triggers, conditions, and actions, to create logic without writing code.

Open: **Blueprints** tab → **New Blueprint**

### Core concepts

| Concept | What it is |
|---------|-----------|
| **Trigger** | Something that starts the logic (keypress, timer, event) |
| **Condition** | A check that must pass before continuing |
| **Action** | Something that happens (play animation, toggle asset, fire effect) |
| **Variable** | A stored value you can reference and change |
| **Flow** | The arrow connections between nodes: execution order |

### Common trigger nodes

| Trigger | When it fires |
|---------|--------------|
| `On Keystroke` | A key is pressed |
| `On Stream Deck Button` | Stream Deck button pressed |
| `On Timer` | Every N seconds |
| `On Character Blink` | Character blinks |
| `On Character Expression Changed` | Expression switches |
| `On Scene Load` | Scene finishes loading |
| `On Start` | Blueprint starts (once, on load) |

### Common action nodes

| Action | What it does |
|--------|-------------|
| `Set Asset Active` | Show/hide a prop, light, or effect |
| `Play Character Animation` | Trigger a character animation clip |
| `Set Character Expression` | Switch expression |
| `Set Asset Property` | Change any property value on any asset |
| `Spawn Particle Effect` | Fire a particle system |
| `Wait` | Pause execution for N seconds |
| `Play Sound` | Play an audio file |
| `Send VMC Message` | Send VMC protocol data out |

### Example: idle bounce every 30 seconds

```
[On Start]
    → [On Timer: 30s, repeat]
        → [Play Character Animation: idle_bounce]
```

Twelve more ready-made graphs (prop toggles, expression cycling, camera switches, alerts) are on [Warudo Scripts You Can Steal](/warudo/scripts/), along with tips for keeping blueprints reliable. Ctrl+D duplicates a blueprint before you make big changes.

---

## C# Scripting (Warudo SDK)

For things blueprints can't do, Warudo exposes a C# plugin API via the Warudo SDK.

### Setup

1. Download Warudo SDK from the official docs
2. Create a Unity project (specific Unity version required: check SDK docs)
3. Import Warudo SDK package
4. Write your plugin as a C# class inheriting from `Plugin`
5. Build and place the `.dll` in Warudo's plugins folder

### Plugin skeleton

```csharp
using Warudo.Core.Attributes;
using Warudo.Core.Plugins;

[PluginType(
    Id = "com.yourname.myplugin",
    Name = "My Plugin",
    Description = "Does something useful",
    Version = "1.0.0"
)]
public class MyPlugin: Plugin {
    protected override void OnCreate() {
        // runs when plugin loads
    }
}
```

### Custom nodes

You can add custom blueprint nodes from a plugin:

```csharp
[NodeType(
    Id = "com.yourname.mycustomnode",
    Title = "My Custom Node"
)]
public class MyCustomNode: Node {
    [FlowInput]
    public Continuation Enter() {
        // your logic here
        return Exit;
    }

    [FlowOutput]
    public Continuation Exit;
}
```

### Accessing scene assets from code

```csharp
// Get a character by name
var character = Scene.GetAsset<CharacterAsset>("MyCharacter");

// Set a blendshape value
character.SetBlendShapeWeight("MouthSmile", 0.8f);

// Get current expression
var expr = character.CurrentExpression;
```

### Sending/receiving data

Warudo's plugin system supports:
- **WebSocket server**: listen for external messages
- **OSC / VMC**: receive external tracking data
- **HTTP**: call external APIs

Useful for: Twitch integration, custom alert handling, external app bridges.

---

## Where to learn more

- [Warudo official docs](https://docs.warudo.app): blueprint reference, SDK API
- Warudo Discord: community examples and help
- → [Scripts you can steal](/warudo/scripts/): ready-to-use blueprints
