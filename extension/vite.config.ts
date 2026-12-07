import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const here = import.meta.dirname;

// Builds the extension into dist-extension/, which Chrome loads unpacked. The manifest and the icons
// are copied from public/ as they are.
export default defineConfig({
  root: here,
  // An extension is served from chrome-extension://<id>/, so every address in it stays relative.
  base: './',
  resolve: {
    // The extension only writes PNG and JPG: the engine's AVIF and WebP WASM encoders stay out of its
    // build. An alias sees the import as written (`./avif`, `./webp`), whoever writes it; today that is
    // src/engine/convert.ts alone. AC-109 holds the build to having only the single AVIF decoder WASM.
    alias: [
      { find: /^\.\/avif$/, replacement: resolve(here, 'no-avif-encode.ts') },
      { find: /^\.\/webp$/, replacement: resolve(here, 'no-webp-encode.ts') },
    ],
  },
  build: {
    outDir: resolve(here, '../dist-extension'),
    emptyOutDir: true,
    // Chrome has preloaded modules by itself for years, and the polyfill is a script nobody asked for.
    modulePreload: { polyfill: false },
    rolldownOptions: {
      input: [resolve(here, 'offscreen.html'), resolve(here, 'notice.html'), resolve(here, 'background.ts')],
      output: {
        // The manifest names the service worker, so its file keeps its name.
        entryFileNames: (chunk) => (chunk.name === 'background' ? 'background.js' : 'assets/[name]-[hash].js'),
      },
    },
  },
  // The engine's worker is a module, as on the site.
  worker: { format: 'es' },
});
