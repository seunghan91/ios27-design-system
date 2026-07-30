# What changed in iOS 27

Apple previewed iOS 27 at the WWDC 2026 keynote on **June 8, 2026**, with further
detail in the Platforms State of the Union. Public beta followed in July 2026;
general release is expected alongside the iPhone 18 in September 2026.

**Liquid Glass was not replaced.** iOS 27 is a readability and control pass over
the design language introduced in iOS 26 — Apple's own framing is that the
changes "streamline" it. Most of the work happens in the material's foundations,
which is why apps inherit much of it without recompiling.

---

## 1. Transparency slider

The headline user-facing change. Settings gains a system-wide slider that runs
the whole range from **ultra clear** to **fully tinted**.

This replaces the situation in iOS 26, where the only escape from the glass look
was the Reduce Transparency accessibility toggle — a binary switch that flattened
the interface as a side effect. iOS 27 makes it a graduated personalization
control instead.

| | iOS 26 | iOS 27 |
|---|---|---|
| Control | Binary accessibility toggle | Continuous system slider |
| Range | Glass, or flattened | Ultra clear → fully tinted |
| Intent | Accessibility accommodation | Personalization |

**Accessibility still sits on top.** Reduce Transparency and Increase Contrast
remain separate settings and must still be honored — the slider does not absorb
them.

In this design system: [`--ios27-glass-transparency`](../packages/tokens/src/materials.json)
plus `--ios27-glass-opacity-scale` / `--ios27-glass-blur-scale`, which every glass
utility multiplies into its own opacity and blur. Five preset classes
(`.ios27-glass-ultra-clear` … `.ios27-glass-fully-tinted`) set the pair.

## 2. Material foundations

- **Stronger diffusion.** The material spreads the content behind it more
  aggressively, so busy backgrounds resolve to a calmer field and foreground text
  holds up.
- **Darkened edge.** A dark outline is drawn around glass elements, giving
  separation from the content beneath. This supersedes the hairline border iOS 26
  used at small sizes.
- **Brighter specular highlights.** The lit rim reads as light catching an edge
  rather than a diffuse sheen.

Together these target the most common iOS 26 complaint: controls dissolving into
whatever sat behind them.

## 3. Uniform toolbar on scroll

When content scrolls beneath a floating bar, iOS 27 draws a single uniform bar
across the top edge rather than letting content show through unevenly. Standard
toolbars get this automatically; custom bars tune it through the existing scroll
edge effect APIs.

In this design system: `.ios27-toolbar-uniform`.

## 4. Sidebars

Sidebars run **edge to edge** and **colored icons return**. iOS 26 rendered
sidebar glyphs monochrome inside an inset panel.

In this design system: `.ios27-sidebar`.

## 5. Prominent Tab

Pre-release reporting described this as search being folded back into the tab
bar. **The shipped kit does not do that.**

iOS 26 gave the tab bar a boolean `Separate Search: True/False`. iOS 27 replaces
it with `Type: Default / Search Role / Prominent Tab`. Measured in kit 27.0.2,
`Search Role` and `Prominent Tab` have **identical structure** — the trailing
capsule differs only in its symbol. Search still sits in its own capsule,
separate from the main tab group; what changed is that the separated slot is no
longer search-only. Any tab can now take it.

Apple's change log entry is simply: *"Renamed 'Separate Search' to 'Prominent
Tab'. Refactored component to use fewer variants and better match the new API."*

Also measured: the minimized tab bar gained a diamond symbol to clarify what the
control does, and 27.0.2 fixed unlinked light/dark bindings on the fifth tab and
the backgrounds.

In this design system: see
[`packages/metadata/components/specs/tab-bar.md`](../packages/metadata/components/specs/tab-bar.md).

## 6. App icons rebuilt

The largest structural change, and a direct answer to complaints that iOS 26
icons looked blurry.

| | iOS 26 | iOS 27 |
|---|---|---|
| Glass | One thick layer applied uniformly on top | Multiple distinct layers baked into the artwork |
| Refraction | Global | Selective, per layer group |
| Artwork legibility | Muted by the overlay | Higher contrast, more detail retained |
| Motion | Gyroscopic specular shimmer that tilted with the device | Removed in the first developer beta |
| Highlights | Around the full edge, motion-tracking | Top and bottom edges only, static, subtler |

**Icon Composer** gained multi-layer Liquid Glass authoring, annotations for
refraction and content effects, and an interactive preview showing how an icon
renders on earlier OS releases. On macOS and iPadOS there is also a new API for
surfacing key app actions as icons in menus (hidden by default).

In this design system: [`packages/tokens/src/icons.json`](../packages/tokens/src/icons.json)
models the layer structure and appearance modes; see [icon-spec.md](./icon-spec.md).

## 7. Performance

Not a design change, but it shapes how motion feels. Apple claims up to **30%
faster app launches**, up to **70% faster** photo loading after capture, up to
**80% faster** AirDrop, smoother Wi-Fi/cellular handoff, and an optimized CPU
scheduler.

## 8. Device support

iOS 27 keeps the entire iOS 26 device list — back to the 2019 iPhone 11 and the
second-generation iPhone SE. No models were dropped.

---

## What this means for adopting the design system

1. **Glass surfaces should react to a transparency setting.** Wire your surfaces
   to the scale variables rather than hard-coding opacity and blur.
2. **Do not lean on motion in icons.** The gyroscopic shimmer is gone; an icon
   whose character depended on it now reads flat.
3. **Re-check contrast at both ends of the slider.** A surface that passes at the
   default can fail at ultra clear.
4. **Search belongs in the tab bar again** if you moved it out for iOS 26.
5. **Sidebar icons can be colored again.**

## Apple's official iOS 27 kits

Apple shipped design kits for iOS 27, iPadOS 27, and macOS 27 on
**[June 23, 2026](https://developer.apple.com/news/?id=e2lxw9l1)** — Figma and
Sketch. Apple's own summary of what they contain:

- Updates to Liquid Glass
- Expanded component and state support
- **Naming changes to better align with code**
- Improved resizing
- Dark Mode added for macOS

The Figma file is
[1651309003795292092](https://www.figma.com/community/file/1651309003795292092/ios-and-ipados-27)
(last updated 2026-07-24). Apple describes it as **fully overhauled** for
"Liquid Glass, layout, sidebar colors, scroll edge effects, and more," and
published it as a **separate file** from the iOS 26 kit rather than an update,
because the structural changes would have broken existing designs.

Sketch UI kit, App Icon Template (Figma, Sketch, Photoshop, Illustrator), and the
rest are on [Apple Design Resources](https://developer.apple.com/design/resources/).

**Reconciliation status (2026-07-29).** Measured against kit 27.0.2 via the
Figma REST API:

| Area | Status |
|---|---|
| Liquid Glass regular / clear | Measured — fills, drop shadows, inner shadows, corner radii |
| Scroll edge effects (soft / hard) | Measured |
| Uniform toolbar, sidebar | Measured |
| App icon canvas, grid, safe areas, squircle curvature, layer slots, name annotations | Measured from the App Icon Template |
| Colors, typography, spacing, component specs | **Still iOS 26 values** |

Two things the kit cannot give us: Figma's `GLASS` effect hides its blur radius
from the REST API (so `backdropBlur` stays a web approximation), and the
transparency slider is a runtime setting with no kit representation.

**What the kit got wrong, caught by measuring the platform instead.** Dynamic
Type and the system fill colours were re-measured on an iOS 26.5 simulator
through UIKit (`UIFont.preferredFont(forTextStyle:compatibleWith:)` and
`UIColor.resolvedColor(with:)`). That found two kit defects — `ax2.title2` and
`ax4.title3` — supplied the `fills` values the kit could not render, and
confirmed that increased-contrast colour variants are still real. Every other
Dynamic Type cell matched the kit exactly. Re-measure when an iOS 27 runtime is
available; base metrics and system colours were identical between the 26 and 27
kits, which is why these are recorded for 27.

### What the measurements corrected

Earlier versions of this repo described the iOS 27 material from Apple's WWDC
wording alone. Several of those descriptions were directionally right but wrong
in implementation:

| Description | What the kit actually does |
|---|---|
| "A darkened edge is drawn around glass elements" | A **light grey ring** — zero-blur drop shadows with +0.5 spread (`#dbdbdb` light, `#a6a6a6` dark) |
| "Brighter specular highlights" | **Dark inner shadows** at ±40 Y offset with −40 spread on the glass layer |
| Corner radius 20–24px | **34px** for regular large and medium |
| Scroll edge hard blur 60 | **6** |
| Scroll edge soft fade blur 60 | **100** |

The kit also exposes an axis the WWDC coverage did not name: `Liquid Glass -
Regular - Small` varies by **Active × Prominent**, and the prominent active state
composites an opaque white backing (94%) with a `#0088ff` tint in `LINEAR_BURN`.

### Apple's own change log

The kit ships a change log page. Beyond the material work, 27.0.0 records:
increased contrast mode **removed** from Colors; buttons renamed to Glass /
Glass Prominent with disabled states and three sizes; tab bars renamed "Separate
Search" to **"Prominent Tab"** and refactored to match the new API; sidebars
extended edge to edge with tinted symbols; sheets merged into one component with
three variants; determinate progress indicators changed from 6pt to 4pt.

