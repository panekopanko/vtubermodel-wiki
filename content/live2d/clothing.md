---
title: "Clothing & Accessories"
seoTitle: "Live2D Clothing Physics: Skirts, Frills and Accessories"
description: "Live2D clothing physics: skirt and dress parameter sets, frills, settings by fabric weight, and accessories."
weight: 380
---
Clothing parameter count scales with size and weight. Heavier/larger pieces need more params to capture the full range of motion. Frills are always minimal: they flutter, they don't drape.

Example layers: [Art: Clothing & Accessories](/live2d/art/clothing/).

## Skirts & dresses: parameter set

- **SkirtFront X1–X2:** Front panel left/right sway. X1 covers the main swing from BodyAngleX, X2 adds a secondary wave for wider or layered skirts.
- **SkirtFront Y1–Y2:** Front panel up/down. Y1 is the hem bounce on BodyAngleY, Y2 adds a trailing wave for longer skirts. Mini skirts often only need Y1.
- **SkirtFront Z1:** Front panel depth on lean. One param is usually enough.
- **SkirtSide X1–X2:** Side panel sway. Driven primarily by BodyAngleX. Two params for medium/full skirts, one for minis.
- **SkirtSide Y1–Y2:** Side panel bounce. Y2 only needed for skirts that fall past the knee.
- **SkirtBack X1–X2:** Back panel sway, usually the same X count as the front. It swings opposite to the front, which gives the skirt its swish.
- **SkirtBack Y1–Y2:** Back panel bounce. Long dresses may use Y1–Y2 with longer Delay on Y2 to give the trailing back a slower follow.
- **SkirtBack Z1:** Depth for the back panel. Single param.
- **SkirtAll S1–S2:** Scale/spread param across the whole skirt. S1 controls how the skirt fans out on BodyAngleX, S2 adds secondary spread for very full/petticoat skirts.

## Frills: parameter set

- **FrillX1:** One left/right param. Frills are too light to need more, and one chain covers the whole band.
- **FrillY1:** One up/down bounce, range ±0.2–0.3. Only the hem moves.
- **FrillZ1:** Single depth param if the frill needs perspective shift. Often omitted for small frills.
- **Physics settings:** Spring type, Mobility 0.6–0.8, Delay 0.05–0.15 so they snap back. Wind 0.1–0.2 adds flutter at rest.

## Scaling by weight & size

- **Mini skirt:** X1 Y1 Z1 S1: minimal set. Tight Mobility (0.3–0.4), short Delay. A mini doesn't have enough fabric to trail.
- **Medium/knee skirt:** X1–X2 Y1–Y2 Z1 S1–S2. Mobility 0.45–0.6, mid Delay (0.2–0.35).
- **Full/floor skirt:** X1–X2 Y1–Y2 Z1 S1–S2 for each panel (front/back/sides). Higher Mobility (0.6–0.75), longer Delay (0.35–0.55) especially on back Y2.
- **Heavy fabric (denim/leather):** Reduce Mobility by ~30% vs baseline. Short Delay. Spring type. Stiff fabric barely moves at all.
- **Light fabric (silk/chiffon):** Mobility 0.7–0.85. Longer Delay (0.4–0.6). Pendulum type. Follows movement slowly and trails behind.

## Accessories

Ribbons, earrings, charms and tails follow the same rules: one physics group each, driven by whatever they hang from.

- **Stiff pieces** (hard charms, stiff bows): Spring type, short delay, small range.
- **Loose pieces** (ribbons, chains, long tails): Pendulum type, more segments, longer delay.
- **On the head** (earrings, hair clips): use the head angles as inputs. **On the body or arms:** use the body or arm parameters. See [Body & Arms](/live2d/body/#secondary-physics-on-arms).

For how physics groups work in general, see [Jiggle Physics](/live2d/physics/).
