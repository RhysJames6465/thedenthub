import { defineConfig } from 'vite';

// Plain static site: index.html + public/ assets. qrcode is the only bundled module.
export default defineConfig({
  build: { outDir: 'dist', assetsInlineLimit: 0 },
});
