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

## 5. Tab bar search reintegrated

iOS 26 pulled the search button out of the tab bar and parked it separately in
the bottom-right corner. iOS 27 reverses that decision and folds search back in
with the other navigation tabs.

Because the change lives at the navigation system level, it applies broadly
across the ecosystem — Apple's own Music, TV, Podcasts, News, and Health apps
among them.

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

**Caveat — this repository has not been reconciled against that kit yet.** The
iOS 27 numbers here are web approximations expressing the direction Apple
described at WWDC 2026, not variables measured from the kit. Values inherited
unchanged from iOS 26 remain traceable to the iOS 26 kit. The reconciliation pass
is open work.

## Sources

- WWDC 2026 keynote and Platforms State of the Union, June 8, 2026
- Apple Developer documentation and Icon Composer release notes
- Contemporaneous reporting: MacRumors (June 10 and June 16, 2026), AppleInsider,
  9to5Mac, Gadgets360, SiliconANGLE
