#!/usr/bin/env node
/**
 * Guardrails for the generated token output.
 *
 * Each check exists because the corresponding defect actually shipped once:
 *   - `undefinedpx` reached three packages when a JSON key moved under a
 *     light/dark subobject while the generator still read it from the top level.
 *   - Dark mode never applied for the whole iOS 26 line because the generator
 *     emitted an at-rule inside a selector list, which browsers discard.
 *   - The framework copies of the glass layer drifted from the generated source
 *     because they were pasted by hand.
 */
import { readFileSync, readdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { execFileSync } from 'child_process';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const failures = [];
const fail = (m) => failures.push(m);

// ── 1. Source JSON parses ──
const srcDir = join(root, 'packages/tokens/src');
for (const f of readdirSync(srcDir).filter((f) => f.endsWith('.json'))) {
  try {
    JSON.parse(readFileSync(join(srcDir, f), 'utf8'));
  } catch (e) {
    fail(`tokens/src/${f}: invalid JSON — ${e.message}`);
  }
}

// ── 2. Generated CSS is present and free of undefined substitutions ──
const cssDir = join(root, 'packages/tokens/dist/css');
if (!existsSync(cssDir)) {
  fail('packages/tokens/dist/css missing — run the tokens build first');
} else {
  for (const f of readdirSync(cssDir).filter((f) => f.endsWith('.css'))) {
    const css = readFileSync(join(cssDir, f), 'utf8');

    // No word boundary: the defect that shipped was "undefinedpx".
    if (/undefined/.test(css)) {
      const line = css.split('\n').findIndex((l) => l.includes('undefined')) + 1;
      fail(`dist/css/${f}:${line}: emitted "undefined" — a token key is missing or moved`);
    }
    if (/NaN/.test(css)) fail(`dist/css/${f}: emitted "NaN"`);

    // An at-rule may never appear inside a selector list; browsers drop the
    // entire rule, silently disabling whatever it declared.
    for (const [i, l] of css.split('\n').entries()) {
      if (/,\s*$/.test(l) || /^\s*@media[^{]*\{\s*:root\s*\{/.test(l)) {
        const prev = css.split('\n')[i - 1] || '';
        if (/^\s*@media/.test(l) && /,\s*$/.test(prev)) {
          fail(`dist/css/${f}:${i + 1}: at-rule inside a selector list — the rule will be discarded`);
        }
      }
    }
  }
}

// ── 3. Framework copies match the generated layer ──
// --check compares without writing; validation must not mutate the tree.
try {
  execFileSync('node', [join(root, 'scripts/sync-glass-layer.mjs'), '--check'], { stdio: 'pipe' });
} catch (e) {
  const out = `${e.stdout || ''}${e.stderr || ''}`.trim();
  fail(`framework glass layer drifted from the generated source:\n  ${out.split('\n').join('\n  ')}`);
}

// ── 4. No Apple Design Resources in the tree ──
try {
  const tracked = execFileSync('git', ['ls-files'], { cwd: root, encoding: 'utf8' });
  const banned = tracked
    .split('\n')
    .filter((f) => /\.(psd|ai|sketch|fig)$|\.icon\/|Apple Design Resources/i.test(f));
  if (banned.length) {
    fail(`Apple Design Resources content is tracked:\n  ${banned.join('\n  ')}`);
  }
} catch {
  /* not a git repo — skip */
}

if (failures.length) {
  console.error('✗ validation failed\n');
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log('✓ tokens validate: JSON parses, CSS clean, framework copies in sync, no Apple assets tracked');
