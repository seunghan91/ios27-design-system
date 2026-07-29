import { defineConfig } from 'tsup'

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    styles: 'src/styles.css',
  },
  format: ['esm', 'cjs'],
  // dts only for the TS entry — the CSS entry has no types.
  dts: { entry: { index: 'src/index.ts' } },
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  sourcemap: true,
  clean: true,
  treeshake: true,
  // esbuild bundles the CSS entry, inlining all @import rules into dist/styles.css.
  loader: { '.css': 'css' },
})
