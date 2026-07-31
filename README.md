<h1 align="center">iOS 27 Design System</h1>

<p align="center">
  <strong>iOS 27's Liquid Glass, turned into copy-paste code for the web.</strong>
</p>

<p align="center">
  Design tokens, 36 component specs, and 48 page recipes ship as CSS and JS —<br/>
  retuned as Apple did at WWDC 2026 (transparency slider, darkened edges, layered app icons).<br/>
  Drop them into <strong>React, Svelte, Rails, or Flutter</strong>.
</p>

<p align="center">
  <sub><strong>This is a web implementation.</strong> There is no SwiftUI package — the repo contains no <code>.swift</code> files.<br/>
  For SwiftUI, use it as a color and dimension spec reference.</sub>
</p>

<p align="center">
  <a href="./docs/whats-new-in-ios27.md">What changed in iOS 27</a> ·
  <a href="./docs/icon-spec.md">Icon model</a> ·
  <a href="./README.ko.md">한국어</a> · <a href="./README.ja.md">日本語</a> · <a href="./README.zh.md">中文</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/iOS_27-Liquid_Glass-007AFF?style=for-the-badge" alt="iOS 27" />
  <img src="https://img.shields.io/badge/Frameworks-4-34C759?style=for-the-badge" alt="4 frameworks" />
  <img src="https://img.shields.io/badge/Components-36-FF9500?style=for-the-badge" alt="36 components" />
  <img src="https://img.shields.io/badge/Pages-48-FF2D55?style=for-the-badge" alt="48 pages" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="MIT" />
</p>

---

## Why this exists

Apple retuned Liquid Glass at WWDC 2026 and shipped official iOS 27 design kits
for **Figma and Sketch** on June 23, 2026. Those are design-tool files — they give
you components to draw with, not tokens to build with. Outside the Apple
toolchain you still have to translate them by hand.

This project turns the iOS 27 design language into tokens and specs you can use
today, across four frameworks. It succeeds
[ios26-design-system](https://github.com/seunghan91/ios26-design-system) and
carries its component and page catalog forward.

## What's new in iOS 27

Liquid Glass was **not** replaced — iOS 27 is a readability and control pass.
Full detail in [docs/whats-new-in-ios27.md](./docs/whats-new-in-ios27.md).

| Change | What it means | In this repo |
|---|---|---|
| **Transparency slider** | A system-wide slider from ultra clear to fully tinted replaces the binary Reduce Transparency toggle | `--ios27-glass-transparency` + 5 preset classes |
| **Stronger diffusion** | Busy backgrounds resolve to a calmer field | Raised frost radii |
| **Darkened edge** | A dark outline separates glass from the content beneath | `--ios27-glass-edge-*` |
| **Brighter specular** | The lit rim reads as light on an edge, not a sheen | `--ios27-glass-specular-*` |
| **Uniform toolbar** | One uniform bar when content scrolls under the top edge | `.ios27-toolbar-uniform` |
| **Sidebars** | Edge to edge, colored icons return | `.ios27-sidebar` |
| **Prominent Tab** | Search stays a separate capsule; the slot is generalized so any tab can take it | Component specs |
| **Layered app icons** | Multiple glass layers baked into artwork; gyroscopic shimmer removed | `tokens/src/icons.json`, `.ios27-app-icon` |

### The transparency slider, in practice

Wire surfaces to the scale variables instead of hard-coding opacity and blur, and
they follow the setting:

```css
@import '@ios27_design_system/tokens/css/materials';
```

```html
<!-- follows the default -->
<nav class="ios27-liquid-glass-me">…</nav>

<!-- pinned to one end of the range -->
<nav class="ios27-liquid-glass-me ios27-glass-ultra-clear">…</nav>
<nav class="ios27-liquid-glass-me ios27-glass-fully-tinted">…</nav>
```

`prefers-reduced-transparency: reduce` still overrides the slider — accessibility
settings sit on top of personalization, exactly as on device.

## Install

```bash
# Design tokens (CSS variables, JS/TS, Dart)
npm install @ios27_design_system/tokens

# Framework packages
npm install @ios27_design_system/react           # React 18 / 19
npm install @ios27_design_system/svelte          # Svelte 5
npm install @ios27_design_system/rails           # Rails 8 + Hotwire
npm install @ios27_design_system/svelte-inertia  # Svelte 5 + Inertia.js

# Component specs and page recipes (docs / AI context)
npm install @ios27_design_system/metadata
```

## What's inside

```
ios27-design-system/                 # pnpm monorepo + Turborepo
├── packages/
│   ├── tokens/                      # @ios27_design_system/tokens
│   │   ├── src/                     # Source JSON (6 files)
│   │   │   ├── colors.json          # 79 variables × 4 modes
│   │   │   ├── typography.json      # 11 styles × 4 variants + Dynamic Type
│   │   │   ├── materials.json       # Liquid Glass, transparency slider,
│   │   │   │                        #   uniform toolbar, sidebar
│   │   │   ├── icons.json           # iOS 27 layered app icon model
│   │   │   ├── spacing.json         # 8pt grid, radius, metrics, safe areas
│   │   │   └── animations.json      # Spring curves, Liquid Glass morphing
│   │   ├── dist/css/                # tokens · typography · materials · icons
│   │   │                            #   · spacing · animations · legacy-aliases
│   │   └── build.js                 # Token pipeline (plain Node, no deps)
│   │
│   ├── react/                       # 14 components + Storybook
│   ├── svelte/                      # CSS-only
│   ├── rails/                       # CSS + Stimulus + ERB partials
│   ├── svelte-inertia/              # CSS-only + Rails layouts
│   ├── flutter/                     # Dart constants
│   └── metadata/                    # 36 component specs · 5 templates
│                                    #   · 5 sections · 48 page recipes
│
├── docs/
│   ├── whats-new-in-ios27.md        # iOS 26 → 27, with sources
│   └── icon-spec.md                 # App icon model and workflow
│
└── skills/ios27-design/             # Claude Code / AI skill (9 references)
```

## Token naming

The canonical prefix is **`--ios27-*`**:

```css
--ios27-color-accent-blue
--ios27-font-body-size
--ios27-space-4
--ios27-radius-lg
--ios27-glass-edge-color
```

iOS 26 names (`--color-*`, `--font-*`, `--space-*`, …) still resolve through an
alias layer, so components written against the old names keep working:

```css
@import '@ios27_design_system/tokens/css/legacy';  /* --color-* → --ios27-color-* */
```

New code should use the canonical names. The alias file is generated, not
maintained by hand.

## Quick start

### Tokens (any framework)

```js
import { colors, typography, materials, icons } from '@ios27_design_system/tokens';

import '@ios27_design_system/tokens/css';              // colors
import '@ios27_design_system/tokens/css/typography';   // type scale
import '@ios27_design_system/tokens/css/materials';    // Liquid Glass + slider
import '@ios27_design_system/tokens/css/icons';        // layered app icons
import '@ios27_design_system/tokens/css/spacing';      // grid, radius, metrics
import '@ios27_design_system/tokens/css/animations';   // springs, durations
```

### React 18 / 19

```tsx
import '@ios27_design_system/react/styles.css';
import { Button, Toolbar, ListSection, ListRow, Toggle } from '@ios27_design_system/react';

export function Settings() {
  return (
    <Page toolbar={<Toolbar title="Settings" largeTitle />}>
      <ListSection header="GENERAL">
        <ListRow trailing={<Toggle defaultChecked label="Wi-Fi" />}>Wi-Fi</ListRow>
      </ListSection>
      <Button variant="filled" size="large">Done</Button>
    </Page>
  );
}
```

### Svelte 5

```svelte
<script>
  import '@ios27_design_system/svelte/tokens.css';
  import '@ios27_design_system/svelte/typography.css';
  import '@ios27_design_system/svelte/materials.css';
</script>

<button class="ios27-button ios27-liquid-glass-sm">Done</button>
```

### Rails 8

```erb
<%= stylesheet_link_tag "ios27/tokens" %>
<%= render "shared/ios27/toolbar", title: "Settings" %>
```

### Flutter

```dart
import 'package:ios27_design/ios27_theme.dart';

MaterialApp(
  theme: iOS27Theme.light(),
  darkTheme: iOS27Theme.dark(),
);
```

## App icons

iOS 27 rebuilt app icons around multiple glass layers baked into the artwork. The
model, authoring guidance, and workflow are in
[docs/icon-spec.md](./docs/icon-spec.md); the machine-readable form is
[`packages/tokens/src/icons.json`](./packages/tokens/src/icons.json).

```html
<div class="ios27-app-icon">
  <div class="ios27-app-icon__layer--background"></div>
  <div class="ios27-app-icon__layer--middle"></div>
  <div class="ios27-app-icon__layer--foreground"></div>
</div>
```

Apple's templates and Icon Composer come from
[developer.apple.com/design/resources](https://developer.apple.com/design/resources/)
under Apple's license. **They are not redistributed here.**

## Component specs

Every spec covers dimensions (pt), variants across size × style × state × mode,
token mapping, state transitions, animation curves, accessibility (44×44pt
minimum target, contrast), and per-framework implementation notes.

**36 components** — Tab Bar, Toolbar, Button, List Row, Alert, Sheet,
Notifications, Progress, Segmented Control, Toggle, Slider, Stepper, Text Field,
Picker, Search Field, Disclosure, Sidebars, Menus, Context Menus, Action Sheets,
Popovers, Charts, Gauges, Rating Indicators, Labels, Keyboards, Widgets, App
Icons, Face ID, Windows, System UI, and more.

**48 page recipes** — 25 iPhone, 23 iPad, each decomposed into template plus
components.

## Architecture

```
Tokens (atoms) → Components (molecules) → Templates (organisms) → Sections → Pages
```

Each layer references the one below. Specs reference token values; templates
compose components; pages instantiate templates.

## AI / agent integration

`skills/ios27-design/` is a Claude Code skill with nine reference files — tokens,
components, layouts, frameworks, SF Symbols, accessibility, glass legibility, and
the Liquid Glass native API mapping.

```bash
git clone https://github.com/seunghan91/ios27-design-system.git
cp -r ios27-design-system/skills/ios27-design ~/.claude/skills/
```

The files are plain Markdown, so they also work as Cursor rules, Windsurf
context, or context for any coding agent.

## Sources and licensing

This is an independent, MIT-licensed reimplementation. It references Apple's
**published values and guidance**; it does not redistribute Apple's assets,
symbols, templates, or kit files.

- **iOS 27 changes** — WWDC 2026 keynote and Platforms State of the Union
  (2026-06-08), Apple Developer documentation, developer beta reporting. Sources
  listed in [docs/whats-new-in-ios27.md](./docs/whats-new-in-ios27.md).
- **Inherited values** — carried from
  [ios26-design-system](https://github.com/seunghan91/ios26-design-system),
  derived from the official
  [iOS & iPadOS 26 Figma Community Kit](https://www.figma.com/community/file/1527721578857867021).
- **Apple's iOS 27 kit** —
  [Figma](https://www.figma.com/community/file/1651309003795292092/ios-and-ipados-27)
  and Sketch, released 2026-06-23, updated 2026-07-24. Reconciling this repo
  against it is open work, tracked in the roadmap.
- **Apple Design Resources** (icon templates, Icon Composer demo project) are
  covered by Apple's own license, which permits building mock-ups for Apple
  platforms but not extraction or redistribution. They are not in this repository.

> **Partially reconciled with Apple's official iOS 27 kit.** Apple shipped iOS 27
> design kits for Figma and Sketch on
> [2026-06-23](https://developer.apple.com/news/?id=e2lxw9l1). This repo has been
> measured against **kit 27.0.2** (Figma
> [1651309003795292092](https://www.figma.com/community/file/1651309003795292092/ios-and-ipados-27))
> on 2026-07-29 via the Figma REST API:
>
> | Area | Status |
> |---|---|
> | Liquid Glass regular / clear, scroll edge effects, uniform toolbar | **Measured** |
> | App icon canvas, grid, safe areas, squircle curvature, layer slots | **Measured** |
> | Spacing, radii, component metrics | **Measured** — 31 values changed, 74 keys added |
> | Typography | **Measured** — Dynamic Type corrected, AX title sizes added |
> | Colors | **Measured — identical to iOS 26.** `fills` unverified: the kit's Fills grid is bound to label variables |
> | Tab bar, sidebar, toolbar specs | **Measured** |
> | Remaining component specs and page recipes | Still iOS 26 |
>
> Figma's `GLASS` effect does not expose its blur radius through the REST API, so
> `backdropBlur` remains a web approximation; everything else in `materials.json`
> is transcribed from the kit. Apple publishes no numeric spec for the material
> itself — on Apple platforms use the SwiftUI `glassEffect` API.

> **Light/Dark parity is mandatory.** Every token and component ships in both
> modes; single-mode contributions are rejected — see
> [CONTRIBUTING.md](./CONTRIBUTING.md#lightdark-parity-contract).
>
> Note that Apple **removed the increased-contrast appearance mode** from the
> iOS 27 Colors page (kit change log 27.0.0: "limited subcomponent support
> interfering with light and dark appearance mode switching"). The four-mode
> contract inherited from iOS 26 therefore no longer matches Apple's own kit for
> colors. Increased Contrast remains an accessibility setting to honor at
> runtime — it is simply no longer a separate authoring mode.

## Roadmap

- [x] Token pipeline (JSON → CSS / JS / Dart), dependency-free
- [x] iOS 27 transparency slider, edge, specular, uniform toolbar, sidebar
- [x] iOS 27 layered app icon model
- [x] Canonical `--ios27-*` naming with legacy aliases
- [x] Claude Code AI skill
- [ ] **Reconcile against Apple's official iOS 27 Figma kit** (file 1651309003795292092)
- [ ] Live demo rebuilt for iOS 27
- [ ] Screenshots regenerated from iOS 27 tokens
- [ ] Dart package on pub.dev
- [ ] Storybook component gallery
- [ ] SwiftUI wrapper components
- [ ] MCP server for design system queries

## Contributing

Help is welcome on: new frameworks (React Native, SwiftUI, Jetpack Compose),
Increased Contrast validation, WCAG audits, live glass demos, and additional page
recipes. Open an issue before large PRs.

## License

MIT — see [LICENSE](./LICENSE).

Apple, iOS, iPadOS, watchOS, Liquid Glass, and SF Symbols are trademarks of Apple
Inc. This project is not affiliated with or endorsed by Apple.

---

<p align="center">
  Built by <a href="https://dcode-labs.com">Dcode Labs</a><br/>
  <sub>If this saved you time, a star helps others find it too.</sub>
</p>
