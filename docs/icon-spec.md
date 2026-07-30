# iOS 27 app icon model

A reference for how an iOS 27 app icon is structured, so tooling and design work
can reason about it. This describes the **model** — layer structure, appearance
modes, and the parameters Icon Composer exposes.

> **No Apple assets here.** Apple's icon templates (Photoshop, Illustrator), the
> Icon Composer demo project, and the Apple Design Resources bundle are licensed
> under the [Apple Design Resources License](https://developer.apple.com/design/resources/)
> and are **not** redistributed by this repository. Download them from
> developer.apple.com/design/resources. That license permits using them to build
> mock-ups of interfaces for Apple platforms; it does not permit extracting,
> repackaging, or redistributing the content.

Machine-readable form: [`packages/tokens/src/icons.json`](../packages/tokens/src/icons.json).
Web approximation CSS: `@ios27_design_system/tokens/css/icons`.

---

## What changed from iOS 26

iOS 26 applied a single thick glass layer uniformly over finished artwork. The
result was widely read as blurry. iOS 27 bakes **multiple distinct Liquid Glass
layers into the artwork itself** and applies refraction **selectively per layer
group**, which restores edge definition and lets the artwork carry detail again.

The gyroscopic specular shimmer — the highlight that tilted with the device — is
gone in the first iOS 27 developer beta. Static highlights remain at the top and
bottom edges, considerably subtler.

## Canvas

*Measured from Apple's official App Icon Template for iOS, iPadOS, macOS and
watchOS 27 (Figma community file 1645923469870515372) on 2026-07-29.*

**1024 × 1024** for iOS, iPadOS, and macOS. **watchOS remains 1088 × 1088** per the
HIG — the template is *titled* "for iOS, iPadOS, macOS and watchOS 27" and draws a
single 1024 canvas, but that names the platforms it serves, not a shared canvas
size. The system applies the platform mask: squircle for iOS/iPadOS/macOS, circle
for watchOS.

| Platform | Layout size | Mask |
|---|---|---|
| iOS / iPadOS / macOS | 1024 × 1024 | Squircle |
| watchOS | **1088 × 1088** | Circle |
| visionOS | 1024 × 1024 | Circle |
| tvOS | 800 × 480 | Rounded rectangle |

Design on the full canvas. Do **not** bake the platform mask, an outer shadow, or
a background plate into the artwork.

### The corner: two numbers that measure different things

Apple's outline is a **continuous-curvature squircle** and Apple publishes no
formula for it. Two figures circulate, and both are correct:

| Figure | What it is |
|---|---|
| **22.37%** of the side | The **parameter radius** design tools expose. Pair it with **60% corner smoothing** (Figma's "iOS" preset) to reproduce Apple's shape. |
| **36.43%** of the side | Where the edge **stops being straight** — measured at 373px on the template's 1024px `App Icon Shape` vector. |

The extent is larger than the radius because continuous-corner smoothing moves the
control points along the edges, easing the arc into the straight run instead of
meeting it at a tangent. An earlier revision of this document treated 22.37% as
merely a bad approximation of 36.43%; that was a misreading.

**For the web:** `border-radius` draws a circular arc, so no single value
reproduces the shape. `border-radius: 22.37%` reads acceptably at small sizes. For
accuracy use an SVG path or a squircle library that supports corner smoothing.

### Safe areas

The template's `Grid > Circles` guide gives three concentric bounds:

| Circle | Diameter | Ratio | Use |
|---|---|---|---|
| Large | 820 | 0.8008 | Outer bound for artwork reaching the edge |
| Medium | 512 | 0.5 | Comfortable bound for a primary mark |
| Small | 204 | 0.1992 | Optical center — keep the focal element inside |

### Grid

`Grid > Subdivisions` divides the canvas into **8 steps of 128px**, plus both
diagonals. These are guides — the template marks them **"Do not export."**

## Appearance modes

One layered source produces every appearance:

`default` · `dark` · `clear-light` · `clear-dark` · `tinted-light` · `tinted-dark`

Authoring keys are `(base)`, `dark`, `clear`, and `tinted`. Anything you do not
author explicitly is derived automatically; authoring a mode overrides derivation
for that mode only.

**All appearances ship together.** A single-mode icon is incomplete — check each
one before release.

## Layer model

### Template slots

Apple's template ships **four layer frames** — `1 – Layer` through `4 – Layer`,
with layer 1 backmost — plus three guide frames marked *"Do not export"*:
`BG`, `Grid`, and `App Icon Shape`. Unused slots can stay empty.

### Layer-name annotations

The template carries authoring hints **in the layer name itself**, so they
survive the export into Icon Composer:

```
color="#4ca6f4"
```

Naming a layer this way sets its fill on import instead of baking the color into
the artwork — which is what makes a single source render correctly across the
light, dark, clear, and tinted appearances.

### Groups

Inside Icon Composer an icon is an ordered list of **groups**, composited back to
front. Each group holds one or more image layers and carries the glass
parameters.

### Group parameters

| Key | Type | Notes |
|---|---|---|
| `blend-mode` | string | Per-appearance. |
| `blur-material` | string \| null | Optional material behind the group. |
| `lighting` | `individual` \| `combined` | `individual` lights each layer separately; `combined` lights the group as one body. |
| `opacity` | 0–1 | Per-appearance. |
| `specular` | boolean | Draws the rim highlight. Typically only on the topmost group. |
| `refractivity.enabled` | boolean | |
| `refractivity.depth` | 0–1 | How far the layer sits below the glass surface. |
| `refractivity.strength` | −1–1 | Refraction intensity. Negative values invert the bend direction. |
| `translucency.enabled` | boolean | Per-appearance. |
| `translucency.value` | 0–1 | Per-appearance. |
| `shadow.kind` | `layer-color` \| `neutral` \| `none` | `layer-color` tints the shadow with the layer's own color. |
| `shadow.opacity` | 0–1 | Per-appearance. |

### Layer parameters

| Key | Type | Notes |
|---|---|---|
| `image-name` | string | SVG preferred, PNG accepted. |
| `name` | string | |
| `fill` | `automatic` \| `none` \| `{solid}` | Per-appearance. |
| `opacity` | 0–1 | Per-appearance. |
| `blend-mode` | string | Per-appearance. |

### Per-appearance specialization

Any key marked per-appearance follows the same shape: a base value applies
everywhere, and an appearance-tagged entry overrides it for that mode only.
This is how one source yields six renderings.

### Color notation

- `srgb:<r>,<g>,<b>,<a>` — components in 0–1
- `gray:<white>,<a>` — components in 0–1

### Platform targeting

Square platforms (iOS, iPadOS, macOS) share one definition unless specialized;
circular platforms (watchOS) are opted into per icon.

## Authoring guidance

**Layer count.** Two minimum, three typical, four practical maximum. The common
shape is background wash → mid element → foreground mark. More layers cost
definition at small sizes.

**Translucency by depth.** Deeper layers sit further behind the glass and read
more translucent:

| Depth | Light | Dark |
|---|---|---|
| Foreground | 0.3 | 0.3 |
| Middle | 0.4 | 0.4 |
| Background | 0.7 | 0.4 |

**Refraction.** Apply it to layers meant to sit *under* the glass, not to the
topmost mark. Refracting the primary mark is precisely what made iOS 26 icons
read as blurry.

**Shadows.** `layer-color` in light appearance keeps colored artwork from going
muddy; `neutral` suits dark and tinted appearances.

**Avoid**

- Baking the platform mask, an outer shadow, or a background plate into artwork
- Text in the icon
- Photographic or highly detailed artwork — the glass finish needs flat,
  confident shapes
- Relying on the iOS 26 gyroscopic shimmer for character; it no longer moves

## Web approximation

For marketing pages, docs, and design previews. Not a spec — the system renders
the real thing.

```css
@import '@ios27_design_system/tokens/css/icons';
```

```html
<div class="ios27-app-icon">
  <div class="ios27-app-icon__layer--background"><!-- wash --></div>
  <div class="ios27-app-icon__layer--middle"><!-- mid element --></div>
  <div class="ios27-app-icon__layer--foreground"><!-- mark --></div>
</div>
```

| Variable | Value |
|---|---|
| `--ios27-icon-radius-ratio` | 0.2237 (squircle approximation) |
| `--ios27-icon-blur-bg` / `-mid` / `-fg` | 12px / 8px / 0px |
| `--ios27-icon-highlight-top` | `rgba(255,255,255,0.5)` |
| `--ios27-icon-highlight-bottom` | `rgba(255,255,255,0.28)` |
| `--ios27-icon-edge` | `rgba(0,0,0,0.14)` |

For precise corners prefer an SVG superellipse mask over `border-radius` — the
Apple squircle is not a rounded rectangle.

## Tooling

**Icon Composer** — Apple's app icon authoring tool. Imports layered SVG/PNG,
composes Liquid Glass layers, previews every appearance, exports for all
platforms. Ships with Xcode; also at developer.apple.com/design/resources.

**Illustrator export script** — Apple ships a script that exports each layer of a
layered document to a uniform artboard size, ready for Icon Composer import.
Install to `/Applications/Adobe Illustrator <version>/Presets/<locale>/Scripts`,
then restart Illustrator. Exports SVG or PNG, and can process the current
document or a multi-document selection.

## Workflow

1. Draw the icon as flat layers — one layer per depth plane.
2. Export layers at a uniform artboard size (Illustrator script, or manual export).
3. Import into Icon Composer and assign layers to groups.
4. Set refraction on the under-glass groups; leave the top mark unrefracted.
5. Check all six appearances, adjusting fills and translucency where derivation
   falls short.
6. Export and verify at small sizes — Home Screen, Settings, Spotlight.
