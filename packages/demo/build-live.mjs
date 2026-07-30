/* ---------------------------------------------------------------------------
 * Builds live.html by inlining the generated token stylesheets.
 *
 * The page consumes --ios27-* properties directly — no bridging layer and no
 * copied values — so whatever the token pipeline emits is what renders. Inlining
 * keeps the output a single self-contained file that opens over file:// and can
 * be published as-is.
 *
 * Run `node packages/tokens/build.js` first, then `node build-live.mjs`.
 * ------------------------------------------------------------------------- */

import { readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const cssDir = join(__dirname, '../tokens/dist/css');

const SHEETS = ['tokens', 'typography', 'spacing', 'materials', 'animations'];

const css = SHEETS.map(name => {
  const body = readFileSync(join(cssDir, `${name}.css`), 'utf8');
  return `/* ===== ${name}.css ===== */\n${body}`;
}).join('\n');

const version = JSON.parse(
  readFileSync(join(__dirname, '../tokens/package.json'), 'utf8')
).version;

const ACCENTS = ['red', 'orange', 'yellow', 'green', 'mint', 'teal',
                 'cyan', 'blue', 'indigo', 'purple', 'pink', 'brown'];

const TYPE = ['large-title', 'title1', 'title2', 'title3', 'headline',
              'subheadline', 'body', 'callout', 'footnote', 'caption1', 'caption2'];

const SEMANTIC = [
  ['bg-primary', 'Background'],
  ['bg-secondary', 'Background 2'],
  ['bg-tertiary', 'Background 3'],
  ['label-primary', 'Label'],
  ['label-secondary', 'Label 2'],
  ['label-tertiary', 'Label 3'],
  ['fill-primary', 'Fill'],
  ['fill-secondary', 'Fill 2'],
];

const SPACE = [0, 1, 2, 3, 4, 5, 6, 8];
const RADIUS = ['sm', 'md', 'lg', 'xl', 'card', 'button', 'glass'];
const GLASS = [
  ['ios27-liquid-glass-sm', 'Small', 'Controls, small chrome'],
  ['ios27-liquid-glass-me', 'Medium', 'Toolbars, tab bars'],
  ['ios27-liquid-glass-la', 'Large', 'Sheets, sidebars'],
  ['ios27-liquid-glass-clear', 'Clear', 'Over media'],
];

const MATERIALS = [
  ['ios27-material-ultrathin', 'Ultra thin'],
  ['ios27-material-thin', 'Thin'],
  ['ios27-material-regular', 'Regular'],
  ['ios27-material-thick', 'Thick'],
  ['ios27-material-chrome', 'Chrome'],
];

const swatch = (varName, label) => `
      <div class="sw">
        <div class="sw__chip" style="background: var(--ios27-color-${varName})"></div>
        <div class="sw__meta"><b>${label}</b><code>--ios27-color-${varName}</code></div>
      </div>`;

const styleBlock = `<style>
${css}

/* ===== page chrome (deliberately minimal — the tokens do the work) ===== */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: var(--ios27-font-family);
  font-size: var(--ios27-font-body-size);
  line-height: var(--ios27-font-body-line-height);
  color: var(--ios27-color-label-primary);
  background: var(--ios27-color-bg-secondary);
  -webkit-font-smoothing: antialiased;
  word-break: keep-all;
  overflow-wrap: break-word;
}
.wrap { max-width: 920px; margin: 0 auto; padding: var(--ios27-space-6) var(--ios27-space-4) 96px; }
header { padding: var(--ios27-space-8) 0 var(--ios27-space-6); }
h1 { font-size: 34px; letter-spacing: -0.4px; margin-bottom: var(--ios27-space-2); }
.sub { color: var(--ios27-color-label-secondary); }
.pill {
  display: inline-block; margin-top: var(--ios27-space-4);
  padding: 4px 12px; border-radius: var(--ios27-radius-full);
  background: var(--ios27-color-fill-secondary);
  font-size: var(--ios27-font-caption1-size);
}
section { margin-top: var(--ios27-space-8); }
h2 {
  font-size: var(--ios27-font-title3-size); margin-bottom: var(--ios27-space-1);
}
.hint { color: var(--ios27-color-label-secondary); font-size: var(--ios27-font-footnote-size); margin-bottom: var(--ios27-space-4); }
.card {
  background: var(--ios27-color-bg-primary);
  border-radius: var(--ios27-radius-card);
  padding: var(--ios27-space-4);
}

/* theme switch */
.themebar { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
.themebar button {
  font: inherit; font-size: var(--ios27-font-footnote-size);
  padding: 6px 14px; border-radius: var(--ios27-radius-full);
  border: 0; cursor: pointer;
  background: var(--ios27-color-fill-secondary);
  color: var(--ios27-color-label-primary);
}
.themebar button[aria-pressed="true"] {
  background: var(--ios27-color-accent-blue); color: #fff;
}
.readout {
  margin-top: var(--ios27-space-3); padding: var(--ios27-space-3);
  border-radius: var(--ios27-radius-md);
  background: var(--ios27-color-fill-quaternary);
  font-size: var(--ios27-font-footnote-size);
}
.readout code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }

/* swatches */
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: var(--ios27-space-3); }
.sw { display: flex; align-items: center; gap: 10px; }
.sw__chip {
  width: 40px; height: 40px; flex: 0 0 40px;
  border-radius: var(--ios27-radius-md);
  box-shadow: inset 0 0 0 0.5px var(--ios27-color-separator-opaque);
}
.sw__meta { min-width: 0; }
.sw__meta b { display: block; font-size: var(--ios27-font-subheadline-size); }
.sw__meta code {
  display: block; font-size: 11px; color: var(--ios27-color-label-tertiary);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}

/* type list */
.type-row { padding: var(--ios27-space-3) 0; border-bottom: 0.5px solid var(--ios27-color-separator-opaque); }
.type-row:last-child { border-bottom: 0; }
.type-row .name {
  font-size: 11px; color: var(--ios27-color-label-tertiary);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace; margin-bottom: 2px;
}

/* spacing */
.sp { display: flex; align-items: center; gap: var(--ios27-space-3); margin-bottom: 6px; }
.sp__bar { height: 14px; border-radius: 3px; background: var(--ios27-color-accent-blue); }
.sp__lab { font-size: 11px; color: var(--ios27-color-label-tertiary); font-family: ui-monospace, Menlo, monospace; }

/* radius */
.rad { display: grid; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: var(--ios27-space-3); }
.rad div {
  aspect-ratio: 1; display: grid; place-items: end center; padding-bottom: 6px;
  background: var(--ios27-color-fill-tertiary); font-size: 10px;
  color: var(--ios27-color-label-secondary);
  font-family: ui-monospace, Menlo, monospace;
}

/* glass — the blur only reads if there is real detail behind it, so the stage
   carries type and shapes rather than a flat wash. */
.glass-stage {
  position: relative; border-radius: var(--ios27-radius-lg); overflow: hidden;
  padding: var(--ios27-space-6) var(--ios27-space-5);
  background:
    radial-gradient(at 12% 18%, var(--ios27-color-accent-blue) 0, transparent 42%),
    radial-gradient(at 88% 12%, var(--ios27-color-accent-pink) 0, transparent 40%),
    radial-gradient(at 72% 82%, var(--ios27-color-accent-orange) 0, transparent 44%),
    radial-gradient(at 26% 88%, var(--ios27-color-accent-purple) 0, transparent 44%),
    var(--ios27-color-accent-indigo);
}
/* Detail behind the panels — this is what the blur acts on. */
.glass-stage__bed {
  position: absolute; inset: 0; pointer-events: none;
  font-weight: 700; font-size: 44px; letter-spacing: -1px; line-height: 1.05;
  color: rgba(255, 255, 255, 0.34);
  padding: var(--ios27-space-4) var(--ios27-space-5);
  overflow: hidden; user-select: none;
}
.glass-stage__bed span { display: block; white-space: nowrap; }
.glass-stage__bed i {
  position: absolute; border-radius: var(--ios27-radius-full);
  background: rgba(255, 255, 255, 0.5);
}
.glass-grid {
  position: relative;
  display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: var(--ios27-space-4);
}
.gtile {
  border-radius: var(--ios27-radius-glass);
  padding: var(--ios27-space-4) var(--ios27-space-3);
  min-height: 118px;
  display: flex; flex-direction: column; justify-content: space-between;
  /* Glass carries label colors, not hardcoded white — the panel is light in
     light mode and dark in dark mode, so white text vanished on the opaque
     variants (measured 1.32:1 against the medium panel). */
  color: var(--ios27-color-label-primary);
}
.gtile b { font-size: var(--ios27-font-subheadline-size); }
.gtile em {
  font-style: normal; font-size: var(--ios27-font-caption2-size);
  color: var(--ios27-color-label-secondary);
}
.gtile .dots { display: flex; gap: 5px; }
.gtile .dots i {
  width: 15px; height: 15px; border-radius: var(--ios27-radius-full);
  background: var(--ios27-color-fill-secondary);
}
.gcaption {
  margin-top: var(--ios27-space-2); font-size: 11px;
  color: var(--ios27-color-label-tertiary);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  overflow: hidden; text-overflow: ellipsis;
}

/* transparency slider — the iOS 27 feature that replaced the binary toggle */
.slider-row { display: flex; align-items: center; gap: var(--ios27-space-3); flex-wrap: wrap; }
.slider-row input[type="range"] { flex: 1 1 220px; accent-color: var(--ios27-color-accent-blue); }
.slider-row output {
  font-family: ui-monospace, Menlo, monospace; font-size: var(--ios27-font-footnote-size);
  font-variant-numeric: tabular-nums; min-width: 3.2em;
}
.presets { display: flex; gap: 6px; flex-wrap: wrap; margin-top: var(--ios27-space-3); }
.presets button {
  font: inherit; font-size: var(--ios27-font-caption1-size);
  padding: 5px 11px; border-radius: var(--ios27-radius-full); border: 0; cursor: pointer;
  background: var(--ios27-color-fill-secondary); color: var(--ios27-color-label-primary);
}
.presets button[aria-pressed="true"] { background: var(--ios27-color-accent-blue); color: #fff; }

/* install */
pre {
  background: var(--ios27-color-fill-quaternary);
  padding: var(--ios27-space-3); border-radius: var(--ios27-radius-md);
  overflow-x: auto; font-size: 12px;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
}
footer { margin-top: var(--ios27-space-8); color: var(--ios27-color-label-tertiary); font-size: var(--ios27-font-caption1-size); }
a { color: var(--ios27-color-accent-blue); }
</style>`;

const bodyBlock = `<div class="wrap">

  <header>
    <h1>iOS 27 Design System</h1>
    <p class="sub">
      Every value on this page is read live from
      <code>@ios27_design_system/tokens</code> — no copied colors,
      no bridging layer.
    </p>
    <span class="pill">tokens v${version}</span>
  </header>

  <section>
    <h2>Dark mode</h2>
    <p class="hint">
      The token layer ships both paths: the system preference and a manual
      override. Switch below — “System” follows your OS.
    </p>
    <div class="card">
      <div class="themebar">
        <button data-t="" aria-pressed="true">System</button>
        <button data-t="light" aria-pressed="false">Light</button>
        <button data-t="dark" aria-pressed="false">Dark</button>
      </div>
      <div class="readout" id="readout"></div>
    </div>
  </section>

  <section>
    <h2>Accent colors</h2>
    <p class="hint">Unchanged between iOS 26 and 27 — the kit ships identical values.</p>
    <div class="card"><div class="grid">
${ACCENTS.map(a => swatch(`accent-${a}`, a[0].toUpperCase() + a.slice(1))).join('')}
    </div></div>
  </section>

  <section>
    <h2>Semantic colors</h2>
    <p class="hint">These are the ones that move when the theme changes.</p>
    <div class="card"><div class="grid">
${SEMANTIC.map(([v, l]) => swatch(v, l)).join('')}
    </div></div>
  </section>

  <section>
    <h2>Typography</h2>
    <p class="hint">Preset classes from <code>tokens/css/typography</code>.</p>
    <div class="card">
${TYPE.map(t => `      <div class="type-row">
        <div class="name">.ios27-${t}</div>
        <div class="ios27-${t}">Sphinx of black quartz, judge my vow</div>
      </div>`).join('\n')}
    </div>
  </section>

  <section>
    <h2>Spacing</h2>
    <p class="hint">8pt grid.</p>
    <div class="card">
${SPACE.map(n => `      <div class="sp">
        <span class="sp__lab">--ios27-space-${n}</span>
        <span class="sp__bar" style="width: calc(var(--ios27-space-${n}) * 4)"></span>
      </div>`).join('\n')}
    </div>
  </section>

  <section>
    <h2>Corner radius</h2>
    <div class="card"><div class="rad">
${RADIUS.map(r => `      <div style="border-radius: var(--ios27-radius-${r})">${r}</div>`).join('\n')}
    </div></div>
  </section>

  <section>
    <h2>Liquid Glass</h2>
    <p class="hint">
      iOS 27 replaced the binary Reduce Transparency toggle with a system-wide
      slider. Drag it — one custom property scales opacity and blur together
      across every panel below.
    </p>

    <div class="card" style="margin-bottom: var(--ios27-space-4)">
      <div class="slider-row">
        <label for="tr">Transparency</label>
        <input id="tr" type="range" min="0" max="1" step="0.01" value="0.5">
        <output id="trOut"></output>
      </div>
      <div class="presets" id="presets">
        <button data-v="0">Fully tinted</button>
        <button data-v="0.25">Tinted</button>
        <button data-v="0.5" aria-pressed="true">Default</button>
        <button data-v="0.75">Clear</button>
        <button data-v="1">Ultra clear</button>
      </div>
      <div class="readout" id="trReadout"></div>
    </div>

    <div class="glass-stage">
      <div class="glass-stage__bed" aria-hidden="true">
        <span>Liquid Glass</span>
        <span>refracts what</span>
        <span>sits behind it</span>
        <i style="width:120px;height:120px;right:6%;top:14%"></i>
        <i style="width:64px;height:64px;left:38%;bottom:8%"></i>
      </div>
      <div class="glass-grid">
${GLASS.map(([c, l, use]) => `        <div>
          <div class="gtile ${c}">
            <div><b>${l}</b><br><em>${use}</em></div>
            <div class="dots"><i></i><i></i><i></i></div>
          </div>
          <div class="gcaption">.${c}</div>
        </div>`).join('\n')}
      </div>
    </div>
  </section>

  <section>
    <h2>Materials</h2>
    <p class="hint">Background materials, over the same backdrop.</p>
    <div class="glass-stage">
      <div class="glass-stage__bed" aria-hidden="true">
        <span>Thin to thick</span>
        <span>chrome layers</span>
        <i style="width:96px;height:96px;left:8%;bottom:12%"></i>
        <i style="width:140px;height:140px;right:10%;top:8%"></i>
      </div>
      <div class="glass-grid">
${MATERIALS.map(([c, l]) => `        <div>
          <div class="gtile ${c}"><div><b>${l}</b></div>
            <div class="dots"><i></i><i></i><i></i></div>
          </div>
          <div class="gcaption">.${c}</div>
        </div>`).join('\n')}
      </div>
    </div>
  </section>

  <section>
    <h2>Use it</h2>
    <div class="card">
<pre>npm install @ios27_design_system/tokens</pre>
<pre>import '@ios27_design_system/tokens/css';
import '@ios27_design_system/tokens/css/typography';
import '@ios27_design_system/tokens/css/spacing';
import '@ios27_design_system/tokens/css/materials';</pre>
<pre>.card {
  background: var(--ios27-color-bg-secondary);
  color: var(--ios27-color-label-primary);
  border-radius: var(--ios27-radius-card);
  padding: var(--ios27-space-4);
}</pre>
      <p class="hint" style="margin: 0">
        Per-stack recipes — Rails + Inertia, Hotwire, React, Flutter — are in
        <code>docs/getting-started.md</code>.
      </p>
    </div>
  </section>

  <footer>
    Values measured off Apple's official iOS 27 Figma Community UI Kit (27.0.2)
    and the iOS simulator runtime. Specifications only — no Apple design files
    are redistributed.
  </footer>

</div>

<script>
const root = document.documentElement;
const readout = document.getElementById('readout');
const buttons = [...document.querySelectorAll('.themebar button')];

function render() {
  const attr = root.getAttribute('data-theme') || '';
  const sysDark = matchMedia('(prefers-color-scheme: dark)').matches;
  const bg = getComputedStyle(root).getPropertyValue('--ios27-color-bg-primary').trim();
  const effective = attr || (sysDark ? 'dark (from OS)' : 'light (from OS)');
  readout.innerHTML =
    'data-theme = <code>' + (attr || '(unset)') + '</code>' +
    ' · effective: <b>' + effective + '</b>' +
    ' · --ios27-color-bg-primary = <code>' + bg + '</code>';
  buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.t === attr)));
}

buttons.forEach(b => b.addEventListener('click', () => {
  const t = b.dataset.t;
  if (t) root.setAttribute('data-theme', t);
  else root.removeAttribute('data-theme');
  render();
}));

matchMedia('(prefers-color-scheme: dark)').addEventListener('change', render);

/* ---- transparency slider -------------------------------------------------
   One custom property drives every glass panel. The scale factors below are the
   linear fit the token source documents (opacity 1.6 - 1.1v, blur 0.5 + 0.8v),
   shown so the numbers are checkable against the rendered result.            */
const tr = document.getElementById('tr');
const trOut = document.getElementById('trOut');
const trReadout = document.getElementById('trReadout');
const presetBtns = [...document.querySelectorAll('#presets button')];
const probe = document.querySelector('.ios27-liquid-glass-me');

function applyTransparency(v, fromPreset) {
  root.style.setProperty('--ios27-glass-transparency', String(v));
  tr.value = String(v);
  trOut.textContent = Number(v).toFixed(2);
  presetBtns.forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.v) === Number(v))));
  const cs = getComputedStyle(probe);
  trReadout.innerHTML =
    'opacity ×<b>' + (1.6 - 1.1 * v).toFixed(2) + '</b>' +
    ' · blur ×<b>' + (0.5 + 0.8 * v).toFixed(2) + '</b>' +
    ' → medium panel: <code>' + cs.backdropFilter + '</code>' +
    ' <code>' + cs.backgroundColor + '</code>';
}

tr.addEventListener('input', () => applyTransparency(Number(tr.value)));
presetBtns.forEach(b => b.addEventListener('click', () => applyTransparency(Number(b.dataset.v), true)));

// prefers-reduced-transparency pins the property to 0 and must win — surface that
// rather than letting the slider look broken.
if (matchMedia('(prefers-reduced-transparency: reduce)').matches) {
  tr.disabled = true;
  presetBtns.forEach(b => (b.disabled = true));
}
applyTransparency(0.5);

// Do not clear data-theme on load — a host page may have set it, and the token
// layer treats it as the explicit override. Reflect what is there instead.
render();
</script>`;

// Standalone page — opens over file:// and deploys to Pages as-is.
writeFileSync(join(__dirname, 'live.html'), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>iOS 27 Design System — Live Tokens</title>
${styleBlock}
</head>
<body>
${bodyBlock}
</body>
</html>
`);

// Artifact variant — the host supplies doctype/head/body, so emit content only.
// Composed from the same two blocks, so the outputs cannot drift.
writeFileSync(join(__dirname, 'live.artifact.html'), `${styleBlock}\n${bodyBlock}\n`);

console.log(`live.html + live.artifact.html written — tokens v${version}, ${SHEETS.length} stylesheets inlined`);
