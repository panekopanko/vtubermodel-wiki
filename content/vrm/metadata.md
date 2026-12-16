---
title: "VRM Metadata & Licensing"
description: "Every VRM file contains a metadata block describing the model and its usage permissions. This is embedded in the file itself: anyone who opens the VRM…"
weight: 710
---
Every VRM file contains a metadata block describing the model and its usage permissions. This is embedded in the file itself: anyone who opens the VRM can see who made it and what they're allowed to do with it.

---

## Metadata fields

| Field | Purpose |
|-------|---------|
| Title | Model name |
| Version | Model version string (your own versioning, not VRM spec version) |
| Author | Creator name |
| Contact URL | Creator's contact link (website, Twitter, etc.) |
| Reference URL | Link to original character design or commission reference |
| Thumbnail | Preview image embedded in the file: 256×256 recommended |

The thumbnail shows in app model browsers and file explorers. Always set it: a model with no thumbnail is invisible in grid views.

---

## Usage permission fields

### VRM 0.x

| Field | Options |
|-------|---------|
| Allowed users | Only author / Explicitly allowed / Everyone |
| Violent usage | Disallow / Allow |
| Sexual usage | Disallow / Allow |
| Commercial usage | Disallow / Allow |
| License type | Redistribution and modification rules (see below) |
| Other license URL | Link to full custom license if applicable |

### VRM 1.0

VRM 1.0 replaced the binary permission flags with a more structured set:

| Field | Options |
|-------|---------|
| Avatar usage | Only author / third-party users allowed |
| Commercial usage | Disallow / Personal / Corporate |
| Credit notation | Required / Unnecessary |
| Modification | Disallow / Allow / Allow + redistribution |
| Redistribution | Disallow / Allow |
| Antisocial / Hate usage | Disallow |
| Political / Religious usage | Disallow |
| Sexual content | Disallow / Allow adults only / Allow all ages |
| Violent content | Disallow / Allow |
| Other license URL | Link to full license terms |

---

## License types (VRM 0.x)

VRM 0.x used a set of named license presets:

| License | Redistribution | Modification |
|---------|---------------|-------------|
| `Redistribution_Prohibited` | No | No |
| `CC0` | Yes | Yes (no conditions) |
| `CC_BY` | Yes | Yes (credit required) |
| `CC_BY_NC` | Non-commercial only | Yes (credit required) |
| `CC_BY_SA` | Yes | Yes (same license) |
| `CC_BY_NC_SA` | Non-commercial only | Yes (same license, non-commercial) |
| `CC_BY_ND` | Yes | No |
| `CC_BY_NC_ND` | Non-commercial only | No |
| `Other` | Defined by Other License URL |

Most VTuber models use `Redistribution_Prohibited`: the creator retains full control and the model may not be re-shared.

---

## Setting metadata in Blender

Using the VRM Add-on for Blender, metadata is set in the VRM panel (Properties → Scene → VRM):

1. Expand the **Meta** section
2. Fill in Title, Author, Contact URL
3. Set the license fields appropriate to your intentions
4. For the thumbnail: assign a 256×256 image in the thumbnail field

The add-on validates required fields on export and warns if anything is missing.

---

## Why metadata matters

- **For personal models:** Sets legal terms if the file is ever leaked or shared without consent. `Redistribution_Prohibited` + explicit author info establishes ownership.
- **For commissions:** Clients should check that their commissioned model's metadata is filled in correctly. An empty Author field makes it harder to prove provenance.
- **For base models:** If you sell or distribute a base model, the license fields define what buyers can do. Buyers should read these before uploading to platforms.
- **For VRChat:** VRChat does not enforce VRM metadata. Uploading to VRChat as a public avatar may conflict with a restrictive license.

---

## Thumbnail tips

- 256×256 minimum, square: non-square images will be cropped
- Show the character's face or upper body clearly
- Plain or gradient background reads better than a complex scene
- Set it as a render from Blender or a screenshot from a viewer before export

A clean thumbnail makes a real difference when browsing model files: it's worth 5 minutes to set.
