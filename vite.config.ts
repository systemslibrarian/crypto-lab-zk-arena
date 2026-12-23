import { defineConfig } from 'vite';

export default defineConfig({
  base: '/crypto-lab-zk-arena/',
  plugins: [
    {
      // Vite minifies the inline styles in index.html but ships the inline
      // scripts' comments. Drop their whole-line `//` comments from the build:
      // dead weight for a visitor, and the source keeps them.
      name: 'strip-inline-script-comments',
      apply: 'build',
      transformIndexHtml: {
        order: 'post',
        handler: (html) => html.replace(/^\s*\/\/.*\n/gm, ''),
      },
    },
  ],
  build: {
    // Single entry, no dynamic imports, no split chunks — nothing in this build
    // ever emits a <link rel="modulepreload">, so Vite's polyfill for browsers
    // that lack it is ~1.2 KB of code that can never run. Turning it off is
    // pure dead-weight removal, not a compatibility trade.
    modulePreload: { polyfill: false },
  },
});
