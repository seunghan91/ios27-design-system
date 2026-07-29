# iOS 27 Component Catalog — React

14 React components ported from the iOS 27 design language. Every component is
accessibility-first (semantic HTML, ARIA, keyboard, focus management,
`prefers-reduced-motion`) and styled entirely with CSS design tokens, so light
and dark mode work automatically.

```tsx
import '@ios27_design_system/react/styles.css'; // once, at your app root
import { Button, Toolbar, /* … */ } from '@ios27_design_system/react';
```

Components with a primary value are **controllable**: pass the controlled prop
(`value` / `checked` / `selected` / `active` / `open`) with `onChange`, or the
`defaultX` form for uncontrolled usage. All components forward refs and spread
extra native attributes onto their root element.

---

## Navigation

### Toolbar

Top navigation bar on a Liquid Glass surface, with an optional Large Title.

| Prop | Type | Default | Notes |
|------|------|---------|-------|
| `title` | `string` | — | Bar + large title text |
| `largeTitle` | `boolean` | `false` | Render an iOS Large Title below the bar |
| `scrollY` | `number` | `0` | Parent-driven; bar collapses (large title hides) when `> 44` |
| `leading` / `trailing` | `ReactNode` | — | Action slots |

```tsx
<Toolbar
  title="Library"
  largeTitle
  scrollY={scrollY}
  leading={<Button variant="plain">Back</Button>}
  trailing={<Button variant="plain">Edit</Button>}
/>
```

### TabBar

Floating bottom tab bar (Liquid Glass). Controllable active tab; `role="tablist"`,
arrow-key navigation.

| Prop | Type | Default | Notes |
|------|------|---------|-------|
| `items` | `{ id, label, icon: ReactNode }[]` | — | Tabs, left-to-right |
| `active` / `defaultActive` | `string` | first item | Controllable active id |
| `onChange` | `(id: string) => void` | — | Selected tab id |

```tsx
<TabBar
  items={[
    { id: 'home', label: 'Home', icon: <HomeIcon /> },
    { id: 'search', label: 'Search', icon: <SearchIcon /> },
  ]}
  defaultActive="home"
  onChange={setTab}
/>
```

### SegmentedControl

Horizontal single-select. `role="tablist"`, arrow/Home/End keys.

| Prop | Type | Default | Notes |
|------|------|---------|-------|
| `segments` | `string[]` | — | Labels |
| `selected` / `defaultSelected` | `number` | `0` | Controllable index |
| `onChange` | `(index: number) => void` | — | Selected index |

```tsx
<SegmentedControl segments={['Day', 'Week', 'Month']} defaultSelected={0} onChange={setRange} />
```

---

## Lists & Layout

### ListRow

Grouped-list row with leading/trailing slots, disclosure chevron, separator.

| Prop | Type | Default | Notes |
|------|------|---------|-------|
| `children` | `ReactNode` | — | Primary content |
| `leading` / `trailing` | `ReactNode` | — | Icon / secondary value |
| `disclosure` | `boolean` | `false` | Trailing `›` chevron |
| `separator` | `boolean` | `true` | Hairline bottom separator |
| `onClick` | `() => void` | — | Makes the row `role="button"` (focusable, Enter/Space) |

```tsx
<ListRow leading={<Icon>★</Icon>} trailing="On" disclosure onClick={open}>
  Notifications
</ListRow>
```

### ListSection

Rounded, clipped grouped container with optional header/footer.

| Prop | Type | Notes |
|------|------|-------|
| `header` / `footer` | `ReactNode` | `.text-footnote.text-secondary` labels |
| `children` | `ReactNode` | Rows (`<ListRow>`) |

```tsx
<ListSection header="General" footer="These settings apply system-wide.">
  <ListRow>Wi-Fi</ListRow>
  <ListRow separator={false}>Bluetooth</ListRow>
</ListSection>
```

### Page

Full-height screen layout: fixed toolbar, scrollable `<main>`, fixed tab bar.

| Prop | Type | Notes |
|------|------|-------|
| `toolbar` | `ReactNode` | Fixed top (`<header>`) |
| `tabbar` | `ReactNode` | Fixed bottom (`<footer>`) |
| `children` | `ReactNode` | Scrollable content |

```tsx
<Page toolbar={<Toolbar title="Settings" />} tabbar={<TabBar items={tabs} />}>
  <ListSection header="General">…</ListSection>
</Page>
```

---

## Actions

### Button

Native `<button>` with iOS variants and sizes.

| Prop | Type | Default |
|------|------|---------|
| `variant` | `'filled' \| 'gray' \| 'tinted' \| 'plain' \| 'liquid-glass'` | `'filled'` |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` |
| `disabled` | `boolean` | `false` |

```tsx
<Button variant="filled" size="large" onClick={save}>Save</Button>
```

### Toggle

Switch as `<button role="switch">` + `aria-checked`. Controllable.

| Prop | Type | Default | Notes |
|------|------|---------|-------|
| `checked` / `defaultChecked` | `boolean` | `false` | Controllable state |
| `onChange` | `(checked: boolean) => void` | — | Next state |
| `label` | `ReactNode` | — | Associated `<label>` (clicking text toggles) |
| `disabled` | `boolean` | `false` | |

```tsx
const [on, setOn] = useState(false);
<Toggle checked={on} onChange={setOn} label="Wi-Fi" />
```

### Slider

Native `<input type="range">` styled with tokens; keyboard + a11y free.

| Prop | Type | Default | Notes |
|------|------|---------|-------|
| `value` / `defaultValue` | `number` | `min` | Controllable |
| `min` / `max` / `step` | `number` | `0` / `100` / `1` | |
| `onChange` | `(value: number) => void` | — | On every input |
| `leading` / `trailing` | `ReactNode` | — | Flank the track |
| `disabled` | `boolean` | `false` | |

```tsx
const [vol, setVol] = useState(40);
<Slider value={vol} onChange={setVol} leading={<Icon>🔈</Icon>} trailing={<Icon>🔊</Icon>} />
```

---

## Overlays

All overlays render through a portal, trap focus while open (Tab cycles, Escape
closes, focus restored on close), and respect reduced motion.

### Alert

Modal `role="alertdialog"` with title / message / actions. Controllable `open`.

| Prop | Type | Notes |
|------|------|-------|
| `open` / `defaultOpen` | `boolean` | Controllable |
| `onChange` | `(open: boolean) => void` | Backdrop tap / action / Escape |
| `title` | `ReactNode` | `aria-labelledby` |
| `message` | `ReactNode` | `aria-describedby` |
| `actions` | `{ label, style?: 'default'\|'cancel'\|'destructive', onClick }[]` | Stacks at 3+ |

```tsx
<Alert
  open={open} onChange={setOpen}
  title="Delete item?" message="This cannot be undone."
  actions={[
    { label: 'Cancel', style: 'cancel', onClick: () => {} },
    { label: 'Delete', style: 'destructive', onClick: remove },
  ]}
/>
```

### Sheet

Bottom sheet with grabber, detent heights, and pointer drag-to-dismiss.

| Prop | Type | Default | Notes |
|------|------|---------|-------|
| `open` / `defaultOpen` | `boolean` | `false` | Controllable |
| `onChange` | `(open: boolean) => void` | — | Backdrop / drag / Escape |
| `detent` | `'medium' \| 'large' \| 'full'` | `'large'` | ~50 / 85 / 100vh |
| `grabber` | `boolean` | `true` | Top pill |
| `title` | `ReactNode` | — | `aria-labelledby` |
| `onClose` | `() => void` | — | After dismissal |

```tsx
<Sheet open={open} onChange={setOpen} detent="medium" title="Filters">
  …content…
</Sheet>
```

### ContextMenu

Right-click / long-press a trigger to open a `role="menu"` at the cursor (viewport-clamped).

| Prop | Type | Notes |
|------|------|-------|
| `groups` | `{ items: { label, icon?, destructive?, onClick }[] }[]` | Groups separated by a divider |
| `children` | `ReactNode` | The trigger |

```tsx
<ContextMenu
  groups={[
    { items: [{ label: 'Copy', onClick: copy }] },
    { items: [{ label: 'Delete', destructive: true, onClick: remove }] },
  ]}
>
  <div>Right-click me</div>
</ContextMenu>
```

---

## Forms

### TextField

Labelled native `<input>` with optional clear button. Controllable value.

| Prop | Type | Default | Notes |
|------|------|---------|-------|
| `value` / `defaultValue` | `string` | — | Controllable |
| `onChange` | `(value: string) => void` | — | On input + clear |
| `label` | `ReactNode` | — | `<label htmlFor>` (generated id) |
| `type` | `'text'\|'email'\|'password'\|'number'\|'search'` | `'text'` | |
| `placeholder` | `string` | `''` | |
| `clearable` | `boolean` | `false` | Clear button when non-empty |
| `disabled` | `boolean` | `false` | |

```tsx
<TextField label="Email" type="email" clearable value={email} onChange={setEmail} />
```

### SearchBar

Native `<input type="search">` with a Cancel button that appears on focus.

| Prop | Type | Default | Notes |
|------|------|---------|-------|
| `value` / `defaultValue` | `string` | — | Controllable |
| `onChange` | `(value: string) => void` | — | Next value |
| `placeholder` | `string` | `'Search'` | |
| `onInput` | `(value: string) => void` | — | On every input event |
| `onSubmit` | `(value: string) => void` | — | On Enter |
| `onCancel` | `() => void` | — | After Cancel clears the value |

```tsx
<SearchBar value={q} onChange={setQ} onSubmit={runSearch} />
```

---

## Foundation classes

The single `styles.css` also ships the design system's foundation utilities you
can use directly on any element:

- Typography: `.text-large-title … .text-caption2` + `.emphasized .italic .text-loose`
- Label colors: `.text-primary .text-secondary .text-tertiary .text-quaternary`
- Materials: `.material-{chrome|thick|regular|thin|ultrathin}`
- Liquid Glass: `.liquid-glass-{large|medium|small|primary|clear}`

CSS variables (tokens) — colors `--color-blue`, labels `--label-secondary`,
backgrounds `--bg-grouped-primary`, spacing `--space-4`, type `--text-headline`,
durations `--duration-fast`, easings `--easing-apple-default`, and more — are all
defined by the foundation and adapt to light/dark automatically.
