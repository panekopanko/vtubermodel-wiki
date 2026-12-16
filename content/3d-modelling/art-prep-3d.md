---
title: "Preparing Art for 3D"
description: "Designing a character for 3D is a fundamentally different problem from designing for 2D. In Live2D, your art exists in a flat plane and only needs to work…"
weight: 580
---
Designing a character for 3D is a fundamentally different problem from designing for 2D. In Live2D, your art exists in a flat plane and only needs to work from one facing direction. In 3D, the model exists in real space: every surface has a front, a back, a side, and an underside that all need to be designed intentionally.

This page covers what to prepare, what to think through before commissioning, and how to communicate it to an artist clearly.

---

## The core difference: 3D space is honest

A 2D design can get away with things that don't make physical sense: a cape that clips through hair, sleeves that merge with the body, proportions that only read correctly from the front. 3D exposes all of that.

Every design element needs to:

- Make physical sense as a surface in 3D space
- Have a defined shape from all viewing angles
- Be separable enough to rig and animate without everything intersecting

If you don't specify these things, your artist will make judgment calls, and you may not like them.

---

## You need references for every angle

The single most common failure point in 3D commissions is incomplete references. Most character sheets only show a front view and maybe a side. That is not enough for 3D.

### What you need to cover

**Front view**
The standard, but make sure it's accurate to the actual proportions, not stylised in a way that can't translate.

**Back view**
What does the back of the clothing look like? Where do seams sit? If there's a hood, cape, or hair accessory, what does it look like from behind?

**Side view**
Full left or right profile. Silhouette matters a lot in 3D: if the nose, chin, chest, and clothing read poorly in silhouette, it will look bad in motion.

**3/4 view**
Not always necessary, but useful for complex face structures or hair that extends away from the head significantly.

**Top-down / bottom-up (if relevant)**
For characters with hats, horns, wings, or unusually layered hair: what does it look like from above? Skirts need an inner surface. Boots need a sole.

**Inner mouth**
If your character will open their mouth for lip sync or expressions, the inside of the mouth needs to be modelled. Teeth, tongue, and inner cheek / gum surfaces. Do not assume the artist will invent these: provide a reference or explicitly state what you want (stylised flat interior, full teeth, etc).

---

## Clothing and complex elements

### Long sleeves

Long sleeves can't be one solid tube or they will crease and distort badly during arm movement. A good modeller will segment them: either by keeping the sleeve geometry loose enough to deform, or by separating it into a distinct physics element.

**What to specify:**
- Does the sleeve end in a cuff, a flare, or hang loose?
- Is it tight-fitting (follows arm movement) or billowy (needs cloth physics)?
- What does the inside of the cuff look like when the wrist is raised?

### Capes and cloaks

Capes are almost always separated from the body and driven by physics (spring bones, MagicaCloth). They cannot be merged with the mesh or they'll clip constantly.

**What to specify:**
- Where does the cape attach? Shoulders, neckline, a clasp?
- What is the weight / drape: heavy and stiff, or light and flowing?
- Does it split (like a tailcoat) or is it a single panel?
- What does the inside of the cape look like? If it has a different lining colour or pattern, you need to provide that reference.

### Layered clothing

Layered outfits (undershirt + jacket + vest, etc.) need to be thought of as separate geometry layers. The inner layer can't just be painted on: it needs to have a physical edge that peeks out.

**What to specify:**
- What's visible, and at what points? (e.g. collar, cuffs, hem)
- Does any layer get toggled/removed as an expression?

### Hair

3D hair is almost always built as segmented planes (hair cards) or stylised geo chunks. It will not look like 2D brushstrokes. Design your hair with this in mind: highly detailed strand-by-strand shading will be reinterpreted in 3D, not copied.

**What to specify:**
- Hair volume and general shape from all angles
- Accessory positions (clips, pins, bows): where exactly they sit relative to the hair
- Whether the hair moves as one piece or in distinct sections

---

## What "making sense in 3D space" means

Run through your design and ask for every element: *if this were a real physical object, what would it look like?*

| Design choice | Problem | Fix |
|---|---|---|
| Massive flat bow at the neck | No defined depth or tie structure | Decide how it's tied: reference a real ribbon |
| Floating collar pieces | No physical attachment point | Define where they meet the body |
| Gradient-coloured hair | Requires texture gradient across cards | Confirm artist can achieve this in their shader |
| Gloves that merge seamlessly with sleeves | Creates rigging nightmare at wrist | Treat gloves as a separate mesh with a clean edge |
| Complex pattern on a curved surface | Pattern will warp on the mesh | Provide flat texture pattern and expect some distortion |
| Wings or horns asymmetric in 2D | 3D requires both sides to be defined | Provide both sides or confirm the 3D interpretation |

---

## Good and bad references for 3D

### Good references

- **3D model sheets** from other games/shows: actual orthographic breakdowns of a character (front, side, back from the same perspective)
- **Other 3D VTuber models** with similar design complexity: shows what translates
- **Real clothing photos** for complex fabric elements (capes, ruffles, layered jackets)
- **3D renders** of your character's silhouette type: gives the modeller a real-space target to hit
- **Anatomy references** for the underlying body shape, especially if you have a non-standard body type

### Bad references

- 2D illustrations only, especially those with heavy stylisation or extreme foreshortening
- Screenshots of the character in a single pose: gives no information about the rest
- Pinterest boards with twenty different unrelated art styles: too much variation
- Concept art that was never intended for 3D production
- Saying "make it look like [character name]" without any supporting sheets

---

## Working with your artist on this

This is where 3D commissions most often go wrong. A good 3D artist will actively ask you questions, flag design elements that need clarification, and sometimes push back on things that won't work. That is what you want.

### What a good artist does

- Asks for all angles before starting blockout
- Flags specific elements they need decisions on ("what does the back of the collar look like?")
- Sends a blockout or greymesh for approval before going into detail: this is where you catch proportion and design problems, not at the end
- Tells you when something in your design doesn't translate to 3D cleanly, and proposes an alternative

### What a bad artist does

- Agrees to everything, asks no questions, and goes quiet
- Skips the blockout approval step
- Invents design solutions without asking, then delivers them as finished
- Says "yes" to design elements they don't know how to execute and hopes you won't notice

### Protecting yourself

The less established an artist's track record, or the more of a language/timezone barrier exists, the more explicit you need to be upfront.

**Put this in writing before payment:**

- All angles that must be provided (front, back, side, top if relevant, inner mouth if applicable)
- A list of specific elements that need clarification ("left and right views of the horn placement", "inside of the cape lining is ivory, not white")
- Approval steps, greymesh sign-off, texture sign-off, rig sign-off, each in writing before the next stage starts
- What happens if something is wrong at delivery: revisions included? At what point?

Being specific feels awkward if you're new to commissioning, but an experienced artist will not be offended by a detailed brief. A bad artist is the one who pushes back on clear expectations.

---

## Pre-commission checklist

Before you finalise a 3D model commission, have answers to all of these:

- [ ] Front, back, and side reference sheets complete
- [ ] Inner mouth design specified (stylised / teeth visible / full tongue)
- [ ] All physics elements identified (cape, hair sections, sleeves, accessories)
- [ ] All layers of clothing specified with edges visible
- [ ] Any asymmetric design elements clarified for both sides
- [ ] Hair volume shown from all angles
- [ ] Accessory attachment points defined
- [ ] Greymesh approval step agreed with artist
- [ ] Texture and shader style agreed (toon, PBR, lilToon, Poiyomi, etc.)
- [ ] Revision scope written into the agreement

---
