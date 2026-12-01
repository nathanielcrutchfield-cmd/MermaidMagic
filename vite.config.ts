/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// base './' lets the same build work at any web address (e.g. GitHub Pages /mermaid-magic/).
const env = (globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env ?? {};
const stamp = env.STAMP ?? new Date().toISOString().slice(0, 16).replace('T', ' ');

export default defineConfig({
  base: './',
  define: { __BUILD__: JSON.stringify(stamp) },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg', 'apple-touch-icon.png'],
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,webp,woff2}'], maximumFileSizeToCacheInBytes: 4000000 },
      manifest: {
        name: 'Mermaid Magic',
        short_name: 'Mermaid Magic',
        description: 'Do chores, earn sparkle, save your family!',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'any',
        background_color: '#7fd3ee',
        theme_color: '#7fd3ee',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
  test: { environment: 'node', include: ['tests/**/*.test.ts'] },
});
