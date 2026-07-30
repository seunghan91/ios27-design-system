# Getting started

How to pull iOS 27 tokens into a project. Every snippet here was run against the
published `1.0.0` packages.

## Which package do I actually need?

The names suggest more symmetry than exists. Only `react` ships components you
can render; the other framework packages ship stylesheets plus a written mapping
you implement against.

| Package | What you get | Runnable components? |
|---|---|---|
| `tokens` | CSS custom properties, JS/TS constants, raw JSON, a Dart file | — foundation |
| `react` | 14 components — Alert, Button, ContextMenu, ListRow, ListSection, Page, SearchBar, SegmentedControl, Sheet, Slider, TabBar, TextField, Toggle, Toolbar | **yes** |
| `svelte` | `tokens.css`, `typography.css`, `materials.css`, and `components.svelte.md` — a per-component implementation guide for runes mode | no, you write them |
| `svelte-inertia` | same as `svelte`, plus `layout.svelte.md` for Rails layouts | no, you write them |
| `rails` | `tokens.css`, a Stimulus controller, ERB partials to copy, `components.md` | partials, copied in |
| `metadata` | 94 Markdown specs — 36 components, 5 templates, 5 sections, 48 page recipes | no, reference material |

`packages/flutter` is **not on npm** — it is a Dart package. See [Flutter](#flutter) below.

Start with `tokens`. Add a framework package only if you want what the table says
it holds.

## Tokens on their own

Enough for most projects.

```bash
npm install @ios27_design_system/tokens
```

```js
import '@ios27_design_system/tokens/css';             // colors — start here
import '@ios27_design_system/tokens/css/typography';
import '@ios27_design_system/tokens/css/spacing';
import '@ios27_design_system/tokens/css/materials';   // Liquid Glass
import '@ios27_design_system/tokens/css/animations';
import '@ios27_design_system/tokens/css/icons';
```

Every property is namespaced `--ios27-`:

```css
.card {
  background: var(--ios27-color-bg-secondary);
  color: var(--ios27-color-label-primary);
  border-radius: var(--ios27-radius-card);
  padding: var(--ios27-space-4);
}
```

Values are also available as JS constants and as raw JSON:

```js
import { colors, typography, spacing } from '@ios27_design_system/tokens';
colors.accents.blue.dark;         // '#0091ff'
typography.styles.body.fontSize;  // 17
```

### Dark mode is already wired

Importing `css` gives you both paths — the system preference and a manual
override:

```css
:root[data-theme="dark"] { … }

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) { … }
}
```

Dark follows the OS with no extra work. For a user-facing theme toggle, set
`data-theme` on `<html>`:

```js
document.documentElement.setAttribute('data-theme', 'dark');   // force dark
document.documentElement.setAttribute('data-theme', 'light');  // force light
document.documentElement.removeAttribute('data-theme');        // follow the OS
```

`data-theme="light"` wins over a dark system preference, which is the point of
the `:not()` guard.

## Rails + Vite + Inertia + Svelte

```bash
npm install @ios27_design_system/tokens @ios27_design_system/svelte-inertia
```

In your Vite entrypoint (`app/frontend/entrypoints/application.js`):

```js
import '@ios27_design_system/tokens/css';
import '@ios27_design_system/tokens/css/typography';
import '@ios27_design_system/tokens/css/spacing';
```

`svelte-inertia` gives you `components.svelte.md` and `layout.svelte.md` —
written guides, not `.svelte` files. Read them and implement the components you
need in your own `app/frontend/components/`. The stylesheets in that package
overlap `tokens`, so importing `tokens/css` is enough; reach for the package's
own `tokens.css` only if you are not installing `tokens`.

## Rails + Hotwire

```bash
npm install @ios27_design_system/tokens @ios27_design_system/rails
```

```js
// app/javascript/application.js
import '@ios27_design_system/tokens/css';
```

The ERB partials are meant to be copied, not rendered from `node_modules`:

```bash
mkdir -p app/views/shared/ios27
cp node_modules/@ios27_design_system/rails/_ios27_helpers.html.erb \
   app/views/shared/ios27/
```

The file is a single collection of partials — split out the ones you want, then
render them:

```erb
<%= render "shared/ios27/toolbar", title: "Settings" %>
```

Register the Stimulus controller:

```js
import Ios27Controller from '@ios27_design_system/rails/controller';
application.register('ios27', Ios27Controller);
```

## React

```bash
npm install @ios27_design_system/react
```

Requires React 18 or 19 as a peer dependency.

```jsx
import '@ios27_design_system/react/styles.css';   // once, at your app root
import { Page, Toolbar, ListSection, ListRow, Toggle } from '@ios27_design_system/react';

export default function Settings() {
  return (
    <Page toolbar={<Toolbar title="Settings" largeTitle />}>
      <ListSection header="Network">
        <ListRow disclosure trailing="Home">Wi-Fi</ListRow>
        <ListRow separator={false} trailing={<Toggle defaultChecked={false} />}>
          Airplane Mode
        </ListRow>
      </ListSection>
    </Page>
  );
}
```

`Page` takes its fixed regions as props (`toolbar`, `tabbar`) and its scrollable
content as children. Row text is the child; `leading` and `trailing` hold the
accessories.

`styles.css` bundles the tokens, so a separate `tokens` install is optional here.

## Flutter

Not published to a registry. Copy the Dart files in, or point at the repo:

```bash
# from your Flutter project
mkdir -p lib/design
curl -L -o lib/design/ios27_theme.dart \
  https://raw.githubusercontent.com/seunghan91/ios27-design-system/main/packages/flutter/ios27_theme.dart
```

Files: `ios27_theme.dart`, `ios27_colors.dart`, `ios27_typography.dart`,
`ios27_materials.dart`. `packages/flutter/README.md` covers usage.

The `tokens` package also emits a plain Dart constants file if you would rather
generate your own layer:

```
node_modules/@ios27_design_system/tokens/dist/dart/ios27_tokens.dart
```

## Specs as AI context

`metadata` is 94 Markdown files with no runtime. Useful when you want a coding
agent to build a screen that matches the system.

```bash
npm install @ios27_design_system/metadata
```

```js
import spec from '@ios27_design_system/metadata/components/tab-bar';
import page from '@ios27_design_system/metadata/pages/iphone/settings-screen';
```

Roots: `components/*`, `templates/*`, `sections/*`, `pages/iphone/*`,
`pages/ipad/*`.

Each spec cites the Figma node it was measured from. Where a value could not be
attested by the kit, the file says so instead of guessing — read the caveat
before treating a number as authoritative.

## Coming from iOS 26

Colors are unchanged between 26 and 27; the kit ships identical values. Spacing,
typography, and materials did change.

If you already have a stylesheet written against the iOS 26 names
(`--color-*`, `--font-*`, `--space-*`), the alias layer keeps it rendering:

```js
import '@ios27_design_system/tokens/css';
import '@ios27_design_system/tokens/css/legacy';
```

Prefer the `--ios27-` names in new code.

> If you are still on `@ios26_design_system/tokens`, note that `1.0.0` shipped a
> broken dark mode — the generator emitted an at-rule inside a selector list, so
> browsers discarded the whole dark block. Upgrade to `1.0.1` or later.

## Increased contrast

Colors carry `icLight` and `icDark` next to `light` and `dark`, but no CSS layer
emits them yet. A `prefers-contrast: more` stylesheet has to be wired by hand
from the JSON or JS exports for now.
