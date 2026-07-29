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
    css += `.ios27-${k}--emphasized {\n`;
    css += `  font-weight: var(--ios27-font-${k}-weight-emphasized);\n`;
    css += '}\n\n';
  }

  return css;
}

function generateMaterialsCSS(mat) {
  let css = `/* iOS 27 Design Tokens — Materials (Liquid Glass) */\n`;
  css += `/* Auto-generated from tokens/materials.json — do not edit */\n\n`;

  const t = mat.transparency;
  const radius = { small: '9999px', medium: '20px', large: '24px' };
  const lg = mat.liquidGlass || {};
  const sizes = pub(lg.regular);

  // ── iOS 27 transparency slider ──
  // The system slider has no web equivalent, so it is modelled as two scale
  // factors that every glass utility multiplies into its opacity and blur.
  if (t) {
    css += `/* iOS 27 transparency slider — 0 = fully tinted, 1 = ultra clear */\n`;
    css += `:root {\n`;
    css += `  --ios27-glass-transparency: ${t._range?.default ?? 0.5};\n`;
    css += `  --ios27-glass-opacity-scale: ${t.presets?.default?.opacityScale ?? 1};\n`;
    css += `  --ios27-glass-blur-scale: ${t.presets?.default?.blurScale ?? 1};\n`;
    css += `}\n\n`;

    for (const [name, p] of pub(t.presets)) {
      css += `.ios27-glass-${kebab(name)} {\n`;
      css += `  --ios27-glass-transparency: ${p.value};\n`;
      css += `  --ios27-glass-opacity-scale: ${p.opacityScale};\n`;
      css += `  --ios27-glass-blur-scale: ${p.blurScale};\n`;
      css += `}\n`;
    }
    css += `\n`;

    // Accessibility settings still win over the personalization slider.
    css += `@media (prefers-reduced-transparency: reduce) {\n`;
    css += `  :root {\n`;
    css += `    --ios27-glass-opacity-scale: ${t.presets?.fullyTinted?.opacityScale ?? 1.6};\n`;
    css += `    --ios27-glass-blur-scale: ${t.presets?.fullyTinted?.blurScale ?? 0.5};\n`;
    css += `  }\n`;
    css += `}\n\n`;
  }

  // ── Light-mode variables ──
  // Every mode-dependent value lives in a custom property so dark mode is a
  // single variable override instead of a duplicated rule per utility class.
  css += `:root {\n`;
  if (lg.edge) {
    css += `  --ios27-glass-edge-width: ${lg.edge.width}px;\n`;
    css += `  --ios27-glass-edge-color: ${rgba(lg.edge.light)};\n`;
  }
  if (lg.specular) {
    css += `  --ios27-glass-specular-width: ${lg.specular.width}px;\n`;
    css += `  --ios27-glass-specular-color: ${rgba(lg.specular.light)};\n`;
  }
  for (const [size, vals] of sizes) {
    const k = size.substring(0, 2);
    const bg = vals.light?.bg ?? vals.light?.default?.bg;
    css += `  --ios27-glass-${k}-rgb: ${rgbTriple(bg)};\n`;
    css += `  --ios27-glass-${k}-alpha: ${alphaOf(bg)};\n`;
    css += `  --ios27-glass-${k}-tint: transparent;\n`;
  }
  if (mat.uniformToolbar) {
    css += `  --ios27-toolbar-rgb: ${rgbTriple(mat.uniformToolbar.light.bg)};\n`;
    css += `  --ios27-toolbar-alpha: ${alphaOf(mat.uniformToolbar.light.bg)};\n`;
    css += `  --ios27-toolbar-edge: ${rgba(mat.uniformToolbar.edge.light)};\n`;
  }
  if (mat.sidebar) {
    css += `  --ios27-sidebar-rgb: ${rgbTriple(mat.sidebar.light.bg)};\n`;
    css += `  --ios27-sidebar-alpha: ${alphaOf(mat.sidebar.light.bg)};\n`;
  }
  css += `}\n\n`;

  // ── Dark-mode overrides ──
  let dark = '';
  if (lg.edge) css += `  --ios27-glass-edge-color: ${rgba(lg.edge.dark)};\n`;
  if (lg.specular) css += `  --ios27-glass-specular-color: ${rgba(lg.specular.dark)};\n`;
  for (const [size, vals] of sizes) {
    const k = size.substring(0, 2);
    const bg = vals.dark?.bg ?? vals.dark?.default?.bg;
    const tint = vals.dark?.tint ?? vals.dark?.default?.tint;
    dark += `  --ios27-glass-${k}-rgb: ${rgbTriple(bg)};\n`;
    dark += `  --ios27-glass-${k}-alpha: ${alphaOf(bg)};\n`;
    dark += `  --ios27-glass-${k}-tint: ${tint ? rgba(tint) : 'transparent'};\n`;
  }
  if (mat.uniformToolbar) {
    dark += `  --ios27-toolbar-rgb: ${rgbTriple(mat.uniformToolbar.dark.bg)};\n`;
    dark += `  --ios27-toolbar-alpha: ${alphaOf(mat.uniformToolbar.dark.bg)};\n`;
    dark += `  --ios27-toolbar-edge: ${rgba(mat.uniformToolbar.edge.dark)};\n`;
  }
  if (mat.sidebar) {
    dark += `  --ios27-sidebar-rgb: ${rgbTriple(mat.sidebar.dark.bg)};\n`;
    dark += `  --ios27-sidebar-alpha: ${alphaOf(mat.sidebar.dark.bg)};\n`;
  }
  css += darkBlock(dark);

  // ── Liquid Glass utilities ──
  for (const [size, vals] of sizes) {
    const k = size.substring(0, 2);
    css += `.ios27-liquid-glass-${k} {\n`;
    css += `  backdrop-filter: blur(calc(${vals.frostRadius}px * var(--ios27-glass-blur-scale, 1)));\n`;
    css += `  -webkit-backdrop-filter: blur(calc(${vals.frostRadius}px * var(--ios27-glass-blur-scale, 1)));\n`;
    css += `  background-color: rgba(var(--ios27-glass-${k}-rgb), calc(var(--ios27-glass-${k}-alpha) * var(--ios27-glass-opacity-scale, 1)));\n`;
    css += `  background-image: linear-gradient(var(--ios27-glass-${k}-tint), var(--ios27-glass-${k}-tint));\n`;
    css += `  border-radius: ${radius[size] || '20px'};\n`;
    // Outer depth shadow, the iOS 27 darkened edge, and the lit rim.
    css += `  box-shadow:\n`;
    css += `    0 0 ${vals.light?.shadow?.blur || 40}px rgba(0, 0, 0, 0.1),\n`;
    css += `    inset 0 0 0 var(--ios27-glass-edge-width, 0.5px) var(--ios27-glass-edge-color),\n`;
    css += `    inset 0 var(--ios27-glass-specular-width, 1px) 0 -0.5px var(--ios27-glass-specular-color);\n`;
    css += `}\n\n`;
  }

  // ── Background materials ──
  for (const [name, vals] of pub(mat.backgroundMaterials)) {
    css += `.ios27-material-${name} {\n`;
    css += `  backdrop-filter: blur(calc(${vals.blurRadius}px * var(--ios27-glass-blur-scale, 1)));\n`;
    css += `  -webkit-backdrop-filter: blur(calc(${vals.blurRadius}px * var(--ios27-glass-blur-scale, 1)));\n`;
    css += `  background: rgba(255, 255, 255, calc(${vals.bgOpacity} * var(--ios27-glass-opacity-scale, 1)));\n`;
    css += `}\n\n`;
  }

  // ── Uniform toolbar (new in iOS 27) ──
  const ut = mat.uniformToolbar;
  if (ut) {
    css += `/* iOS 27 uniform toolbar — applied once content scrolls under the top bar */\n`;
    css += `.ios27-toolbar-uniform {\n`;
    css += `  backdrop-filter: blur(calc(${ut.blurRadius}px * var(--ios27-glass-blur-scale, 1)));\n`;
    css += `  -webkit-backdrop-filter: blur(calc(${ut.blurRadius}px * var(--ios27-glass-blur-scale, 1)));\n`;
    css += `  background: rgba(var(--ios27-toolbar-rgb), calc(var(--ios27-toolbar-alpha) * var(--ios27-glass-opacity-scale, 1)));\n`;
    css += `  border-bottom: ${ut.edge.width}px solid var(--ios27-toolbar-edge);\n`;
    css += `  transition: background ${ut.transition.duration}s ${ut.transition.easing},\n`;
    css += `              backdrop-filter ${ut.transition.duration}s ${ut.transition.easing};\n`;
    css += `}\n\n`;
  }

  // ── Sidebar (edge to edge, colored icons in iOS 27) ──
  const sb = mat.sidebar;
  if (sb) {
    css += `/* iOS 27 sidebar — edge to edge, colored icons */\n`;
    css += `.ios27-sidebar {\n`;
    css += `  backdrop-filter: blur(calc(${sb.light.blurRadius}px * var(--ios27-glass-blur-scale, 1)));\n`;
    css += `  -webkit-backdrop-filter: blur(calc(${sb.light.blurRadius}px * var(--ios27-glass-blur-scale, 1)));\n`;
    css += `  background: rgba(var(--ios27-sidebar-rgb), calc(var(--ios27-sidebar-alpha) * var(--ios27-glass-opacity-scale, 1)));\n`;
    css += `  padding-inline: 0;\n`;
    css += `  border-radius: 0;\n`;
    css += `}\n\n`;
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
  for (const [depth] of pub(tl)) {
    css += `.ios27-app-icon__layer--${depth} {\n`;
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
