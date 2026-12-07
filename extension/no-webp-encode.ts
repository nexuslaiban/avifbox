// Stand-in for `src/engine/webp.ts` in the browser extension build (`extension/vite.config.ts`).
// The extension only writes PNG and JPG, so libwebp's WASM encoder stays out of `dist-extension/`.

export async function encodeWebp(): Promise<Blob> {
  throw new Error('The browser extension does not encode WebP');
}
