# Contributing to iOS 27 Design System

Thanks for your interest in contributing. This document codifies the non-negotiable design contracts that every change must respect.

---

## Light/Dark Parity Contract

**Rule**: Every new token, component, screenshot, and template must ship **all four modes** simultaneously: **Light**, **Dark**, **Increased Contrast Light**, **Increased Contrast Dark**. Single-mode contributions will be rejected.

iOS 27 ships dark mode + Increase Contrast / Reduce Transparency toggles at the OS level. A token that exists only in light is broken on more than half the platform surface.

### Why this matters

We have seen these regressions repeatedly across downstream consumers (logi, tennis_bracket, ainote, krx_listing). The same 8 patterns surface again and again whenever a contributor adds a light-only surface:

1. **White background + white text** — works in light, vanishes when OS flips dark
2. **Pale placeholder** — `placeholder-gray-400` collapses below 1.5:1 on dark surface (WCAG 1.4.3 fail)
3. **Ghost button** — `bg-stone-900 text-white` disappears into dark background
4. **Color-only error** — red text without icon/label, fails for color-blind users and on dark
5. **Invisible input border** — `border-gray-200` blends into dark card (3:1 non-text contrast fail)
6. **Autofill color clash** — browser yellow autofill overrides dark tokens
7. **FOUC** — light → dark flash on first paint (missing pre-paint script)
8. **Pure `#000` / `#FFF`** — halation on dark, glare on light. Always near-black `#0B0B0F` and softened-white `#F2F2F7`.

### How to apply

#### Tokens (`packages/tokens/src/colors.json`)

Every color entry must have **4 keys**: `light`, `dark`, `lightIC`, `darkIC`. If you cannot derive a defensible IC value, do not ship the token.

```json
{
  "label.primary": {
    "light": "#0B0B0F",
    "dark":  "#F2F2F7",
    "lightIC": "#000000",
    "darkIC":  "#FFFFFF"
  }
}
```

#### Components (`packages/components/**`)

- Reference tokens only — never hard-code hex, `rgba()`, or Tailwind color literals like `bg-red-50`.
- For semantic state (alert / warning / success): provide explicit dark variants. `bg-red-50` must be paired with `dark:bg-red-950/40 dark:text-red-300`.
- Provide an `aria-label` or visible label for any color-coded state — never rely on color alone (WCAG 1.4.1).

#### Screenshots (`docs/images/`)

A new component PR must include **four screenshots**:

- `<name>-light.png`
- `<name>-dark.png`
- `<name>-light-ic.png`
- `<name>-dark-ic.png`

Generated from the live preview at the same viewport. CI will reject single-mode docs.

#### WCAG contrast targets (verified by contributor)

| Surface | Light min | Dark min |
|---|---|---|
| Body text on background | 4.5:1 | 4.5:1 |
| Large text (≥18pt) | 3:1 | 3:1 |
| Non-text (borders, icons, focus rings) | 3:1 | 3:1 |
| Placeholder | 4.5:1 if it conveys meaning, else 3:1 with visible label |

**Muted-text reference values** (verified ≥4.5:1, do NOT use common defaults like `#6B7280` or `#8E8E93` which fail):

| Token | Light hex (on `#F2F2F7`) | Dark hex (on `#0B0B0F`) |
|---|---|---|
| `text-muted` | `#52525B` (7.40:1) | `#B0B0B5` (10.50:1) |
| `text-placeholder` (with visible label) | `#595E66` (5.95:1) | `#9A9AA0` (7.42:1) |
| `text-disabled` (≥3:1 only) | `#71717A` (4.61:1) | `#7C7C82` (4.74:1) |

Use a contrast checker (Chrome DevTools, https://webaim.org/resources/contrastchecker/) and paste the ratio into the PR body.

### PR checklist

Copy into your PR description:

```
## Light/Dark Parity
- [ ] Tokens added to all 4 modes (light / dark / lightIC / darkIC)
- [ ] No hard-coded color literals in components
- [ ] Dark variant explicit for every semantic state color
- [ ] WCAG: body 4.5:1 / large 3:1 / non-text 3:1 — verified in all 4 modes
- [ ] Color-only meaning eliminated (icon + label pairs)
- [ ] 4 screenshots attached (light / dark / lightIC / darkIC)
- [ ] No pure `#000` (use `#0B0B0F`) or pure `#FFF` (use `#F2F2F7`) in dark/light surfaces
- [ ] If interactive: `:focus-visible` ring ≥3:1 in **all 4 modes** (light, dark, lightIC, darkIC)
- [ ] Autofill: `input:-webkit-autofill` styled in all 4 modes (override Chrome's yellow with `-webkit-box-shadow inset` + matching token text color) — do not let browser autofill clash with dark surfaces
```

### Reference

- WCAG 2.2 SC 1.4.3 (Contrast — Minimum), 1.4.11 (Non-text Contrast), 1.4.1 (Use of Color)
- Apple HIG: [Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode), [Color](https://developer.apple.com/design/human-interface-guidelines/color)
- Downstream consumer memo: `~/.claude/projects/-Users-seunghan/memory/design-light-dark-parity.md`

---

## License

By contributing you agree your contributions are licensed under the MIT License (see `LICENSE`).
