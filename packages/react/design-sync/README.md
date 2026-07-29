# iOS 27 Design System

A React component library in the Apple iOS & iPadOS 27 design language — Liquid
Glass surfaces, system colors, SF-style typography, and materials. Synced from
[`@ios27_design_system/react`](https://github.com/seunghan91/ios27-design-system/tree/main/packages/react).

## Cards

14 components across five groups:

- **Navigation** — Toolbar, TabBar, SegmentedControl
- **Lists & Layout** — ListRow, ListSection, Page
- **Actions** — Button, Toggle, Slider
- **Overlays** — Alert, Sheet, ContextMenu
- **Forms** — TextField, SearchBar

Each preview is static HTML styled by the single `styles.css` (design tokens +
typography + materials + every component's CSS). Component classes are `ios27-`
prefixed; foundation utilities (`.text-headline`, `.material-thick`,
`.liquid-glass-large`, …) are shared. Light + dark adapt automatically via the
token layer.

## Use in code

```bash
npm install @ios27_design_system/react
```

```tsx
import '@ios27_design_system/react/styles.css';
import { Button, Toggle, SegmentedControl } from '@ios27_design_system/react';
```
