import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifestFilename: 'manifest.json',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
      },
      manifest: {
        name: 'Drum Practice',
        short_name: 'Drum Practice',
        start_url: '/drum-app/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#00acc1',
        icons: [
          { src: '/drum-app/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/drum-app/icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
    }),
  ],
  base: '/drum-app/',
  build: {
    outDir: 'dist',
  },
  server: {
    port: 3000,
  },
});
