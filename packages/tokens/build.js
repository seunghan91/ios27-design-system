import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// ── Read source tokens ──
const colors = JSON.parse(readFileSync(join(__dirname, 'src/colors.json'), 'utf8'));
const typography = JSON.parse(readFileSync(join(__dirname, 'src/typography.json'), 'utf8'));
const materials = JSON.parse(readFileSync(join(__dirname, 'src/materials.json'), 'utf8'));
const spacing = JSON.parse(readFileSync(join(__dirname, 'src/spacing.json'), 'utf8'));
const animations = JSON.parse(readFileSync(join(__dirname, 'src/animations.json'), 'utf8'));
const icons = JSON.parse(readFileSync(join(__dirname, 'src/icons.json'), 'utf8'));

// ── Ensure output dirs ──
['dist/css', 'dist/js', 'dist/dart'].forEach(d => {
  const p = join(__dirname, d);
  if (!existsSync(p)) mkdirSync(p, { recursive: true });
});

// ══════════════════════════════════════════════
// CSS Custom Properties Generation
// ══════════════════════════════════════════════

function generateColorCSS(colors) {
  let light = ':root {\n';
  let dark = '';

  // Accents
  for (const [name, vals] of pub(colors.accents)) {
    light += `  --ios27-color-accent-${name}: ${vals.light};\n`;
    dark += `  --ios27-color-accent-${name}: ${vals.dark};\n`;
  }

  // Labels
  for (const [name, vals] of pub(colors.labels)) {
    if (vals.light?.hex) {
      const a = vals.light.a ?? 1;
      light += `  --ios27-color-label-${name}: ${vals.light.hex}${a < 1 ? hexAlpha(a) : ''};\n`;
      const da = vals.dark?.a ?? 1;
      dark += `  --ios27-color-label-${name}: ${vals.dark.hex}${da < 1 ? hexAlpha(da) : ''};\n`;
    }
  }

  // Backgrounds
  for (const [name, vals] of pub(colors.backgrounds)) {
    light += `  --ios27-color-bg-${kebab(name)}: ${vals.light};\n`;
    dark += `  --ios27-color-bg-${kebab(name)}: ${vals.dark};\n`;
  }

  // Backgrounds Grouped
  for (const [name, vals] of pub(colors.backgroundsGrouped)) {
    light += `  --ios27-color-bg-grouped-${kebab(name)}: ${vals.light};\n`;
    dark += `  --ios27-color-bg-grouped-${kebab(name)}: ${vals.dark};\n`;
  }

  // Fills
  for (const [name, vals] of pub(colors.fills)) {
    if (vals.light?.hex) {
      light += `  --ios27-color-fill-${name}: ${vals.light.hex}${hexAlpha(vals.light.a)};\n`;
      dark += `  --ios27-color-fill-${name}: ${vals.dark.hex}${hexAlpha(vals.dark.a)};\n`;
    }
  }

  // Grays
  for (const [name, vals] of pub(colors.grays)) {
    if (typeof vals === 'string') {
      light += `  --ios27-color-gray-${name}: ${vals};\n`;
      dark += `  --ios27-color-gray-${name}: ${vals};\n`;
    } else if (vals.light) {
      light += `  --ios27-color-gray-${name}: ${vals.light};\n`;
      dark += `  --ios27-color-gray-${name}: ${vals.dark};\n`;
    }
  }

  // Separators
  for (const [name, vals] of pub(colors.separators)) {
    if (typeof vals.light === 'string') {
      light += `  --ios27-color-separator-${name}: ${vals.light};\n`;
      dark += `  --ios27-color-separator-${name}: ${vals.dark};\n`;
    } else if (vals.light?.hex) {
      light += `  --ios27-color-separator-${name}: ${vals.light.hex}${hexAlpha(vals.light.a)};\n`;
      dark += `  --ios27-color-separator-${name}: ${vals.dark.hex}${hexAlpha(vals.dark.a)};\n`;
    }
  }

  // Overlays
  for (const [name, vals] of pub(colors.overlays)) {
    if (vals.light?.hex) {
      light += `  --ios27-color-overlay-${name}: ${vals.light.hex}${hexAlpha(vals.light.a)};\n`;
      dark += `  --ios27-color-overlay-${name}: ${vals.dark.hex}${hexAlpha(vals.dark.a)};\n`;
    }
  }

  light += '}\n';

  return `/* iOS 27 Design Tokens — Colors */\n/* Auto-generated from tokens/colors.json */\n\n${light}\n${darkBlock(dark)}`;
}

function generateTypographyCSS(typo) {
  let css = `/* iOS 27 Design Tokens — Typography */\n/* Font: ${typo.fontFamily} */\n\n:root {\n`;
  css += `  --ios27-font-family: "${typo.fontFamily}", ${typo.fallback};\n\n`;

  for (const [name, style] of pub(typo.styles)) {
    const k = kebab(name);
    css += `  --ios27-font-${k}-size: ${style.fontSize}px;\n`;
    css += `  --ios27-font-${k}-line-height: ${style.lineHeight}px;\n`;
    css += `  --ios27-font-${k}-letter-spacing: ${style.letterSpacing}px;\n`;
    css += `  --ios27-font-${k}-weight: ${fontWeight(style.regular)};\n`;
    if (style.emphasized) {
      css += `  --ios27-font-${k}-weight-emphasized: ${fontWeight(style.emphasized)};\n`;
    }
    css += '\n';
  }
  css += '}\n\n';

  // Utility classes
  for (const [name, style] of pub(typo.styles)) {
    const k = kebab(name);
    css += `.ios27-${k} {\n`;
    css += `  font-family: var(--ios27-font-family);\n`;
    css += `  font-size: var(--ios27-font-${k}-size);\n`;
    css += `  line-height: var(--ios27-font-${k}-line-height);\n`;
    css += `  letter-spacing: var(--ios27-font-${k}-letter-spacing);\n`;
    css += `  font-weight: var(--ios27-font-${k}-weight);\n`;
    css += '}\n';
    // The emphasized custom property only exists when the style declares an
    // emphasized weight — Headline does not, since its regular weight is already
    // Semibold. Fall back to the regular weight so the class renders that
    // instead of resolving to nothing and dropping font-weight entirely.
    css += `.ios27-${k}--emphasized {\n`;
    css += style.emphasized
      ? `  font-weight: var(--ios27-font-${k}-weight-emphasized);\n`
      : `  font-weight: var(--ios27-font-${k}-weight-emphasized, var(--ios27-font-${k}-weight));\n`;
    css += '}\n\n';
  }

  return css;
}

function generateMaterialsCSS(mat) {
  let css = `/* iOS 27 Design Tokens — Materials (Liquid Glass) */\n`;
  css += `/* Generated from tokens/materials.json — measured from Apple's iOS 27 UI Kit ${mat._reference?.kitVersion || ''} */\n\n`;

  const t = mat.transparency;
  const lg = mat.liquidGlass || {};
  // Scales are recomputed inside each utility rather than on :root. A custom
  // property is substituted where it is DECLARED, so a value computed on :root
  // would be inherited as a fixed number and a preset class further down the
  // tree could never change it.
  const _o = t?._derive?.opacityScale || { base: 1.6, slope: -1.1 };
  const _b = t?._derive?.blurScale || { base: 0.5, slope: 0.8 };
  const TVAR = `var(--ios27-glass-transparency, ${t?._range?.default ?? 0.5})`;
  const OSCALE = `calc(${_o.base} + ${_o.slope} * ${TVAR})`;
  const BSCALE = `calc(${_b.base} + ${_b.slope} * ${TVAR})`;
  const wa = mat.webApproximation?.backdropBlur || {};
  // Saturation is not kit-attested — the kit exposes no filter stack. Blur alone
  // renders as a flat milky wash because it averages colour away; Apple's material
  // visibly boosts the chroma of what sits behind it.
  const SAT = mat.webApproximation?.backdropSaturate ?? 1.8;
  const sizes = [['large', 'la'], ['medium', 'me'], ['small', 'sm']];

  // ── iOS 27 transparency slider ──
  // A runtime system setting with no kit representation, modelled as two scale
  // factors every glass utility multiplies into its opacity and blur.
  if (t) {
    // --ios27-glass-transparency is the single source: the two scale factors
    // are derived from it, so setting the slider value alone drives everything
    // and the variable is never dead.
    const presets = pub(t.presets);
    css += `/* iOS 27 transparency slider — 0 = fully tinted, 1 = ultra clear */\n:root {\n`;
    css += `  --ios27-glass-transparency: ${t._range?.default ?? 0.5};\n}\n\n`;
    for (const [name, p] of presets) {
      css += `.ios27-glass-${kebab(name)} { --ios27-glass-transparency: ${p.value}; }\n`;
    }
    // Accessibility must beat the personalization presets. A preset class sets
    // the variable ON THE ELEMENT, which wins over an inherited :root value —
    // so every preset selector is repeated here at equal specificity but later
    // in source order.
    const presetSelectors = presets.map(([n]) => `.ios27-glass-${kebab(n)}`).join(',\n  ');
    css += `\n@media (prefers-reduced-transparency: reduce) {\n`;
    css += `  :root,\n  ${presetSelectors} {\n`;
    css += `    --ios27-glass-transparency: ${t.presets?.fullyTinted?.value ?? 0};\n  }\n}\n\n`;
  }

  // ── Light-mode variables ──
  css += `:root {\n`;
  const rim = lg.rim, ins = lg.innerShadow;
  if (rim) {
    css += `  --ios27-glass-rim: ${rgba(rim.light)};\n`;
    css += `  --ios27-glass-rim-sm: ${rgba(rim.smallLight)};\n`;
    css += `  --ios27-glass-rim-spread: ${rim.spread}px;\n`;
  }
  if (ins) css += `  --ios27-glass-inner: ${rgba(ins.light)};\n`;
  for (const [size, k] of sizes) {
    const v = lg.regular?.[size]; if (!v) continue;
    const bg = v.light?.bg, sh = v.light?.shadow;
    css += `  --ios27-glass-${k}-rgb: ${rgbTriple(bg)};\n`;
    css += `  --ios27-glass-${k}-alpha: ${alphaOf(bg)};\n`;
    css += `  --ios27-glass-${k}-overlay: ${v.light?.overlay ? rgba(v.light.overlay) : 'transparent'};\n`;
    if (sh) css += `  --ios27-glass-${k}-shadow: 0 ${sh.offsetY}px ${sh.blur}px ${rgba(sh)};\n`;
  }
  if (lg.clear) {
    css += `  --ios27-glass-clear-base: ${rgba(lg.clear.base)};\n`;
    css += `  --ios27-glass-clear-overlay: ${rgba(lg.clear.overlay)};\n`;
  }
  const ut = mat.uniformToolbar, sb = mat.sidebar, se = mat.scrollEdgeEffect;
  if (ut) {
    css += `  --ios27-toolbar-rgb: ${rgbTriple(ut.light.bg)};\n`;
    css += `  --ios27-toolbar-alpha: ${alphaOf(ut.light.bg)};\n`;
    css += `  --ios27-toolbar-edge: ${rgba(ut.edge.light)};\n`;
  }
  if (sb) {
    css += `  --ios27-sidebar-rgb: ${rgbTriple(sb.light.bg)};\n`;
    css += `  --ios27-sidebar-alpha: ${alphaOf(sb.light.bg)};\n`;
  }
  for (const [name, vals] of pub(mat.backgroundMaterials)) {
    css += `  --ios27-material-${name}-rgb: ${rgbTriple(vals.light)};\n`;
    css += `  --ios27-material-${name}-alpha: ${alphaOf(vals.light)};\n`;
    if (vals.lightOverlay) css += `  --ios27-material-${name}-overlay: ${rgba(vals.lightOverlay)};\n`;
  }
  if (se?.hard) {
    css += `  --ios27-scroll-hard-rgb: ${rgbTriple(se.hard.light.bg)};\n`;
    css += `  --ios27-scroll-hard-alpha: ${alphaOf(se.hard.light.bg)};\n`;
    css += `  --ios27-scroll-hard-border: ${rgba(se.hard.light.border)};\n`;
  }
  css += `}\n\n`;

  // ── Dark-mode overrides ──
  let dark = '';
  if (rim) {
    dark += `  --ios27-glass-rim: ${rgba(rim.dark)};\n`;
    dark += `  --ios27-glass-rim-sm: ${rgba(rim.smallDark)};\n`;
  }
  if (ins) dark += `  --ios27-glass-inner: ${rgba(ins.dark)};\n`;
  for (const [size, k] of sizes) {
    const v = lg.regular?.[size]; if (!v) continue;
    const bg = v.dark?.bg, sh = v.dark?.shadow;
    dark += `  --ios27-glass-${k}-rgb: ${rgbTriple(bg)};\n`;
    dark += `  --ios27-glass-${k}-alpha: ${alphaOf(bg)};\n`;
    dark += `  --ios27-glass-${k}-overlay: transparent;\n`;
    if (sh) dark += `  --ios27-glass-${k}-shadow: 0 ${sh.offsetY}px ${sh.blur}px ${rgba(sh)};\n`;
  }
  if (ut) {
    dark += `  --ios27-toolbar-rgb: ${rgbTriple(ut.dark.bg)};\n`;
    dark += `  --ios27-toolbar-alpha: ${alphaOf(ut.dark.bg)};\n`;
    dark += `  --ios27-toolbar-edge: ${rgba(ut.edge.dark)};\n`;
  }
  if (sb) {
    dark += `  --ios27-sidebar-rgb: ${rgbTriple(sb.dark.bg)};\n`;
    dark += `  --ios27-sidebar-alpha: ${alphaOf(sb.dark.bg)};\n`;
  }
  for (const [name, vals] of pub(mat.backgroundMaterials)) {
    dark += `  --ios27-material-${name}-rgb: ${rgbTriple(vals.dark)};\n`;
    dark += `  --ios27-material-${name}-alpha: ${alphaOf(vals.dark)};\n`;
    if (vals.lightOverlay) dark += `  --ios27-material-${name}-overlay: transparent;\n`;
  }
  if (se?.hard) {
    dark += `  --ios27-scroll-hard-rgb: ${rgbTriple(se.hard.dark.bg)};\n`;
    dark += `  --ios27-scroll-hard-alpha: ${alphaOf(se.hard.dark.bg)};\n`;
    dark += `  --ios27-scroll-hard-border: ${rgba(se.hard.dark.border)};\n`;
  }
  css += darkBlock(dark);

  // ── Liquid Glass utilities ──
  // Shadow stack mirrors the kit: outer depth shadow, a light rim ring drawn as
  // a zero-blur spread shadow, and the two inner shadows on the glass layer.
  for (const [size, k] of sizes) {
    const v = lg.regular?.[size]; if (!v) continue;
    const blur = wa[size] ?? 12;
    const r = v.cornerRadius;
    css += `.ios27-liquid-glass-${k} {\n`;
    css += `  backdrop-filter: blur(calc(${blur}px * ${BSCALE})) saturate(${SAT});\n`;
    css += `  -webkit-backdrop-filter: blur(calc(${blur}px * ${BSCALE})) saturate(${SAT});\n`;
    css += `  background-color: rgba(var(--ios27-glass-${k}-rgb), calc(var(--ios27-glass-${k}-alpha) * ${OSCALE}));\n`;
    css += `  background-image: linear-gradient(var(--ios27-glass-${k}-overlay), var(--ios27-glass-${k}-overlay));\n`;
    css += `  border-radius: ${r}px;\n`;
    css += `  box-shadow:\n`;
    css += `    var(--ios27-glass-${k}-shadow),\n`;
    css += `    0 0 0 var(--ios27-glass-rim-spread, 0.5px) ${k === 'sm' ? 'var(--ios27-glass-rim-sm)' : 'var(--ios27-glass-rim)'},\n`;
    if (ins) {
      css += `    inset 0 ${ins.offsetY}px ${ins.blur}px ${ins.spread}px var(--ios27-glass-inner),\n`;
      css += `    inset 0 ${-ins.offsetY}px ${ins.blur}px ${ins.spread}px var(--ios27-glass-inner);\n`;
    } else {
      css = css.replace(/,\n$/, ';\n');
    }
    css += `}\n\n`;
  }

  // Active + Prominent: opaque white backing plus a burned-in tint.
  const pr = lg.regular?.small?.prominent;
  if (pr) {
    css += `/* Active + Prominent small glass — white backing plus a LINEAR_BURN tint */\n`;
    css += `.ios27-liquid-glass-sm.ios27-glass-prominent {\n`;
    css += `  border-radius: ${lg.regular.small.cornerRadiusActive}px;\n`;
    css += `  background-color: rgba(${rgbTriple(pr.backing)}, ${pr.backing.opacity});\n`;
    css += `  background-image: linear-gradient(${rgba(pr.tint)}, ${rgba(pr.tint)});\n`;
    css += `  background-blend-mode: color-burn;\n`;
    css += `  --_kitBlendMode: ${pr.blendMode || pr.tint.blendMode};\n`;
    css += `}\n\n`;
  }

  if (lg.clear) {
    css += `.ios27-liquid-glass-clear {\n`;
    css += `  backdrop-filter: blur(calc(${wa.clear ?? 12}px * ${BSCALE})) saturate(${SAT});\n`;
    css += `  -webkit-backdrop-filter: blur(calc(${wa.clear ?? 12}px * ${BSCALE})) saturate(${SAT});\n`;
    css += `  background-color: var(--ios27-glass-clear-overlay);\n`;
    css += `  border-radius: ${lg.clear.cornerRadius}px;\n`;
    css += `  box-shadow: 0 ${lg.clear.shadow.offsetY}px ${lg.clear.shadow.blur}px ${rgba(lg.clear.shadow)};\n`;
    css += `}\n\n`;
  }

  // ── Background materials ──
  // Light materials are white-based and dark materials are black-based, so the
  // colour has to move with the mode. Emitting only the light value renders a
  // bright panel on a dark page.
  for (const [name, vals] of pub(mat.backgroundMaterials)) {
    css += `.ios27-material-${name} {\n`;
    css += `  backdrop-filter: blur(calc(${vals.blurRadius}px * ${BSCALE}));\n`;
    css += `  -webkit-backdrop-filter: blur(calc(${vals.blurRadius}px * ${BSCALE}));\n`;
    css += `  background-color: rgba(var(--ios27-material-${name}-rgb), calc(var(--ios27-material-${name}-alpha) * ${OSCALE}));\n`;
    if (vals.lightOverlay) {
      css += `  background-image: linear-gradient(var(--ios27-material-${name}-overlay), var(--ios27-material-${name}-overlay));\n`;
    }
    css += `}\n\n`;
  }

  // ── Scroll edge effects ──
  if (se) {
    css += `/* Scroll edge effects — measured from the kit */\n`;
    if (se.soft) {
      css += `.ios27-scroll-edge-soft {\n`;
      css += `  backdrop-filter: blur(calc(${se.soft.containerBlur}px * ${BSCALE}));\n`;
      css += `  -webkit-backdrop-filter: blur(calc(${se.soft.containerBlur}px * ${BSCALE}));\n}\n\n`;
      css += `.ios27-scroll-edge-soft::before {\n`;
      css += `  content: "";\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n`;
      css += `  opacity: ${se.soft.layerOpacity};\n`;
      css += `  backdrop-filter: blur(calc(${se.soft.layerBlur}px * ${BSCALE}));\n`;
      css += `  -webkit-backdrop-filter: blur(calc(${se.soft.layerBlur}px * ${BSCALE}));\n`;
      css += `  -webkit-mask-image: linear-gradient(to bottom, #000, transparent);\n`;
      css += `  mask-image: linear-gradient(to bottom, #000, transparent);\n}\n\n`;
    }
    if (se.hard) {
      css += `.ios27-scroll-edge-hard {\n`;
      css += `  backdrop-filter: blur(calc(${se.hard.blur}px * ${BSCALE}));\n`;
      css += `  -webkit-backdrop-filter: blur(calc(${se.hard.blur}px * ${BSCALE}));\n`;
      css += `  background: rgba(var(--ios27-scroll-hard-rgb), calc(var(--ios27-scroll-hard-alpha) * ${OSCALE}));\n`;
      css += `  border-bottom: ${se.hard.light.border.width}px solid var(--ios27-scroll-hard-border);\n}\n\n`;
    }
  }

  // ── Uniform toolbar ──
  if (ut) {
    css += `/* iOS 27 uniform toolbar — applied once content scrolls under the top bar */\n`;
    css += `.ios27-toolbar-uniform {\n`;
    css += `  backdrop-filter: blur(calc(${ut.blurRadius}px * ${BSCALE}));\n`;
    css += `  -webkit-backdrop-filter: blur(calc(${ut.blurRadius}px * ${BSCALE}));\n`;
    css += `  background: rgba(var(--ios27-toolbar-rgb), calc(var(--ios27-toolbar-alpha) * ${OSCALE}));\n`;
    css += `  border-bottom: ${ut.edge.width}px solid var(--ios27-toolbar-edge);\n`;
    css += `  transition: background ${ut.transition.duration}s ${ut.transition.easing},\n`;
    css += `              backdrop-filter ${ut.transition.duration}s ${ut.transition.easing};\n}\n\n`;
  }

  // ── Sidebar ──
  if (sb) {
    css += `/* iOS 27 sidebar — edge to edge, tinted symbols */\n`;
    css += `.ios27-sidebar {\n`;
    css += `  backdrop-filter: blur(calc(${sb.light.blurRadius}px * ${BSCALE}));\n`;
    css += `  -webkit-backdrop-filter: blur(calc(${sb.light.blurRadius}px * ${BSCALE}));\n`;
    css += `  background: rgba(var(--ios27-sidebar-rgb), calc(var(--ios27-sidebar-alpha) * ${OSCALE}));\n`;
    css += `  padding-inline: 0;\n  border-radius: 0;\n}\n\n`;
  }

  return css;
}

function generateIconsCSS(ic) {
  let css = `/* iOS 27 Design Tokens — App Icons (layered Liquid Glass) */\n`;
  css += `/* Auto-generated from tokens/icons.json — web approximation, not a spec */\n\n`;

  const w = ic.webApproximation || {};
  const tl = ic.authoringGuidance?.translucencyByDepth || {};
  const blurVar = d => (d === 'background' ? 'bg' : d === 'middle' ? 'mid' : 'fg');

  css += `:root {\n`;
  css += `  --ios27-icon-radius-ratio: ${w.cornerRadiusRatio};\n`;
  css += `  --ios27-icon-blur-bg: ${w.layerBlur?.background}px;\n`;
  css += `  --ios27-icon-blur-mid: ${w.layerBlur?.middle}px;\n`;
  css += `  --ios27-icon-blur-fg: ${w.layerBlur?.foreground}px;\n`;
  css += `  --ios27-icon-edge: ${rgba(w.edgeDarkening)};\n`;
  css += `  --ios27-icon-highlight-top: ${rgba(w.edgeHighlight?.top)};\n`;
  css += `  --ios27-icon-highlight-bottom: ${rgba(w.edgeHighlight?.bottom)};\n`;
  for (const [depth, vals] of pub(tl)) {
    css += `  --ios27-icon-opacity-${depth}: ${vals.light};\n`;
  }
  css += `}\n\n`;

  let dark = '';
  for (const [depth, vals] of pub(tl)) {
    dark += `  --ios27-icon-opacity-${depth}: ${vals.dark};\n`;
  }
  css += darkBlock(dark);

  css += `.ios27-app-icon {\n`;
  css += `  position: relative;\n`;
  css += `  isolation: isolate;\n`;
  css += `  overflow: hidden;\n`;
  css += `  border-radius: calc(var(--ios27-icon-radius-ratio) * 100%);\n`;
  css += `  box-shadow:\n`;
  css += `    0 ${w.dropShadow?.y}px ${w.dropShadow?.blur}px ${rgba(w.dropShadow)},\n`;
  css += `    inset 0 ${w.edgeHighlight?.top?.width}px 0 -0.5px var(--ios27-icon-highlight-top),\n`;
  css += `    inset 0 calc(-1 * ${w.edgeHighlight?.bottom?.width}px) 0 -0.5px var(--ios27-icon-highlight-bottom),\n`;
  css += `    inset 0 0 0 ${w.edgeDarkening?.width}px var(--ios27-icon-edge);\n`;
  css += `}\n\n`;

  // Layer depth helpers — deeper layers blur and fade more.
  // Layers stack on top of each other inside .ios27-app-icon, back to front.
  css += `.ios27-app-icon > [class*="ios27-app-icon__layer"] {\n`;
  css += `  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n`;
  css += `  display: flex;\n  align-items: center;\n  justify-content: center;\n`;
  css += `}\n\n`;
  const order = { background: 1, middle: 2, foreground: 3 };
  for (const [depth] of pub(tl)) {
    css += `.ios27-app-icon__layer--${depth} {\n`;
    css += `  z-index: ${order[depth] ?? 1};\n`;
    css += `  filter: blur(var(--ios27-icon-blur-${blurVar(depth)}));\n`;
    css += `  opacity: var(--ios27-icon-opacity-${depth});\n`;
    css += `}\n`;
  }

  return css;
}

function generateAnimationsCSS(anim) {
  let css = `/* iOS 27 Design Tokens — Animations */\n\n:root {\n`;

  // Durations
  for (const [name, val] of pub(anim.duration)) {
    if (typeof val === 'number') {
      css += `  --ios27-duration-${name}: ${val}s;\n`;
    }
  }
  css += '\n';

  // Semantic durations
  for (const [name, val] of pub(anim.duration?.semantic)) {
    css += `  --ios27-duration-${kebab(name)}: ${val}s;\n`;
  }
  css += '\n';

  // Easings
  for (const [name, val] of pub(anim.easing)) {
    if (typeof val === 'string') {
      css += `  --ios27-easing-${kebab(name)}: ${val};\n`;
    }
  }
  // Spring approximations
  for (const [name, val] of pub(anim.easing?.spring)) {
    if (typeof val === 'string') {
      css += `  --ios27-easing-spring-${name}: ${val};\n`;
    }
  }

  css += '}\n';
  return css;
}

// ── JS/TS module generation ──
function generateJSModule() {
  return `// iOS 27 Design Tokens — ES Module
// Auto-generated — do not edit

export const colors = ${JSON.stringify(colors, null, 2)};
export const typography = ${JSON.stringify(typography, null, 2)};
export const materials = ${JSON.stringify(materials, null, 2)};
export const spacing = ${JSON.stringify(spacing, null, 2)};
export const animations = ${JSON.stringify(animations, null, 2)};
export const icons = ${JSON.stringify(icons, null, 2)};

export default { colors, typography, materials, spacing, animations, icons };
`;
}

function generateCJSModule() {
  return `// iOS 27 Design Tokens — CommonJS
// Auto-generated — do not edit

const colors = ${JSON.stringify(colors, null, 2)};
const typography = ${JSON.stringify(typography, null, 2)};
const materials = ${JSON.stringify(materials, null, 2)};
const spacing = ${JSON.stringify(spacing, null, 2)};
const animations = ${JSON.stringify(animations, null, 2)};
const icons = ${JSON.stringify(icons, null, 2)};

module.exports = { colors, typography, materials, spacing, animations, icons };
`;
}

function generateDTS() {
  return `// iOS 27 Design Tokens — TypeScript Declarations
export declare const colors: typeof import('../src/colors.json');
export declare const typography: typeof import('../src/typography.json');
export declare const materials: typeof import('../src/materials.json');
export declare const spacing: typeof import('../src/spacing.json');
export declare const animations: typeof import('../src/animations.json');
export declare const icons: typeof import('../src/icons.json');

declare const tokens: {
  colors: typeof colors;
  typography: typeof typography;
  materials: typeof materials;
  spacing: typeof spacing;
  animations: typeof animations;
  icons: typeof icons;
};
export default tokens;
`;
}

// ── Dart generation ──
function generateDart() {
  let dart = `// iOS 27 Design Tokens for Flutter\n// Auto-generated — do not edit\n\nimport 'dart:ui';\n\n`;

  // Color helper
  dart += `Color _hex(String hex, [double opacity = 1.0]) {\n`;
  dart += `  hex = hex.replaceFirst('#', '');\n`;
  dart += `  if (hex.length == 6) hex = 'FF\$hex';\n`;
  dart += `  return Color(int.parse(hex, radix: 16)).withOpacity(opacity);\n`;
  dart += `}\n\n`;

  // Accent colors
  dart += `class IOS27Colors {\n  IOS27Colors._();\n\n`;
  for (const [name, vals] of pub(colors.accents)) {
    dart += `  static final ${name}Light = _hex('${vals.light}');\n`;
    dart += `  static final ${name}Dark = _hex('${vals.dark}');\n`;
  }
  dart += `}\n`;

  return dart;
}

function generateSpacingCSS(sp) {
  let css = `/* iOS 27 Design Tokens — Spacing, Radius, Component Metrics */\n`;
  css += `/* Auto-generated from tokens/spacing.json — do not edit */\n\n:root {\n`;

  for (const [step, val] of pub(sp.scale)) {
    css += `  --ios27-space-${step}: ${val}px;\n`;
  }
  css += `\n`;
  for (const [name, val] of pub(sp.inset)) {
    css += `  --ios27-inset-${name}: ${val}px;\n`;
  }
  css += `\n`;
  for (const [name, val] of pub(sp.radius)) {
    if (typeof val === 'number') css += `  --ios27-radius-${name}: ${val}px;\n`;
  }
  for (const [name, val] of pub(sp.radius?.semantic)) {
    if (typeof val === 'number') css += `  --ios27-radius-${kebab(name)}: ${val}px;\n`;
  }
  css += `\n`;
  for (const [comp, vals] of pub(sp.components)) {
    for (const [prop, val] of pub(vals)) {
      if (typeof val === 'number') css += `  --ios27-${kebab(comp)}-${kebab(prop)}: ${val}px;\n`;
    }
  }
  css += `}\n`;
  return css;
}

// Legacy aliases. Components written against the iOS 26 variable names keep
// working: the canonical --ios27-* property holds the value, the old name
// points at it. New code should use the canonical name.
function generateLegacyAliases(cssFiles) {
  const names = new Set();
  for (const css of cssFiles) {
    for (const m of css.matchAll(/^\s*(--ios27-(?:color|font|duration|easing|space|inset|radius)[a-z0-9-]*)\s*:/gm)) {
      names.add(m[1]);
    }
  }
  let css = `/* iOS 27 Design Tokens — Legacy aliases (iOS 26 variable names) */\n`;
  css += `/* Auto-generated — prefer the canonical --ios27-* names in new code */\n\n:root {\n`;
  for (const n of [...names].sort()) {
    css += `  ${n.replace('--ios27-', '--')}: var(${n});\n`;
  }
  css += `}\n`;
  return css;
}

// ── Helpers ──
// Iterate only public token keys. Keys prefixed with "_" are metadata/notes
// (_reference, _disclaimer, _note, etc.) and must never be emitted as CSS/Dart values.
function pub(obj) { return Object.entries(obj || {}).filter(([k]) => !String(k).startsWith('_')); }
function kebab(s) { return s.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase(); }
function hexAlpha(a) { return Math.round(a * 255).toString(16).padStart(2, '0'); }

// Dark-mode block. Mode-dependent values are emitted as custom property
// overrides here rather than duplicated per utility class.
//
// Two separate rules are required. An earlier version emitted
//   :root[data-theme="dark"], @media (prefers-color-scheme: dark) { :root {
// which puts an at-rule inside a selector list — the prelude fails to parse and
// browsers drop the whole block, so dark mode silently never applied.
// The :not([data-theme="light"]) guard lets an explicit light choice win over
// the OS preference.
function darkBlock(body) {
  const indented = body.replace(/^(?=.)/gm, '  ');
  return `:root[data-theme="dark"] {\n${body}}\n\n` +
         `@media (prefers-color-scheme: dark) {\n` +
         `  :root:not([data-theme="light"]) {\n${indented}  }\n}\n\n`;
}

// Accept either "#rrggbb" or { hex, a } and normalize for CSS.
function rgbTriple(c) {
  const hex = String((c && c.hex) || c || '#000000').replace('#', '');
  const full = hex.length === 3 ? hex.split('').map(x => x + x).join('') : hex;
  const n = parseInt(full, 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
}
function alphaOf(c) { return c && typeof c === 'object' && c.a != null ? c.a : 1; }
function rgba(c) { return c ? `rgba(${rgbTriple(c)}, ${alphaOf(c)})` : 'transparent'; }
function fontWeight(w) {
  const map = { 'Regular': 400, 'Medium': 500, 'Semibold': 600, 'Bold': 700 };
  return map[w] || 400;
}

// ══════════════════════════════════════════════
// Build
// ══════════════════════════════════════════════

console.log('Building @ios27/tokens...');

writeFileSync(join(__dirname, 'dist/css/tokens.css'), generateColorCSS(colors));
writeFileSync(join(__dirname, 'dist/css/typography.css'), generateTypographyCSS(typography));
writeFileSync(join(__dirname, 'dist/css/materials.css'), generateMaterialsCSS(materials));
writeFileSync(join(__dirname, 'dist/css/animations.css'), generateAnimationsCSS(animations));
writeFileSync(join(__dirname, 'dist/css/icons.css'), generateIconsCSS(icons));

const cssColors = generateColorCSS(colors);
const cssTypography = generateTypographyCSS(typography);
const cssAnimations = generateAnimationsCSS(animations);
const cssSpacing = generateSpacingCSS(spacing);
writeFileSync(join(__dirname, 'dist/css/spacing.css'), cssSpacing);
writeFileSync(join(__dirname, 'dist/css/legacy-aliases.css'),
  generateLegacyAliases([cssColors, cssTypography, cssAnimations, cssSpacing]));
writeFileSync(join(__dirname, 'dist/index.js'), generateJSModule());
writeFileSync(join(__dirname, 'dist/index.cjs'), generateCJSModule());
writeFileSync(join(__dirname, 'dist/index.d.ts'), generateDTS());
writeFileSync(join(__dirname, 'dist/dart/ios27_tokens.dart'), generateDart());

console.log('✓ dist/css/tokens.css');
console.log('✓ dist/css/typography.css');
console.log('✓ dist/css/materials.css');
console.log('✓ dist/css/animations.css');
console.log('✓ dist/css/icons.css');
console.log('✓ dist/css/spacing.css');
console.log('✓ dist/css/legacy-aliases.css');
console.log('✓ dist/index.js (ESM)');
console.log('✓ dist/index.cjs (CJS)');
console.log('✓ dist/index.d.ts');
console.log('✓ dist/dart/ios27_tokens.dart');
console.log('Done!');
