import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { VitePWA } from "vite-plugin-pwa"
import { inspectAttr } from 'kimi-plugin-inspect-react'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [
    inspectAttr(),
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      includeAssets: ['favicon.png', 'icons/*.png', 'samples/*.png'],
      manifest: {
        id: 'prism-news-visuals',
        name: 'Prism — News in Visuals',
        short_name: 'Prism',
        description: "Today's news, in visuals. A daily swipeable feed of charts, photos, cartoons and rankings.",
        theme_color: '#0b0c0c',
        background_color: '#0b0c0c',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '.',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        navigateFallback: undefined,
        // daily feed images + data are fetched on demand, never precached
        globIgnores: ['**/feed/**', '**/data/**'],
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkFirst',
            options: { cacheName: 'prism-html', networkTimeoutSeconds: 3 },
          },
          {
            // the daily feed index: always try network, fall back to last seen
            urlPattern: ({ url }) => url.pathname.includes('/data/feed.json'),
            handler: 'NetworkFirst',
            options: { cacheName: 'prism-feed-data', networkTimeoutSeconds: 4 },
          },
          {
            // collected visuals (legacy local files + hotlinked source CDNs):
            // cache on device so viewed/saved items keep working offline
            urlPattern: ({ url }) =>
              url.pathname.includes('/feed/')
              || ['i.redd.it', 'ourworldindata.org', 'cdn.statcdn.com'].includes(url.host),
            handler: 'CacheFirst',
            options: {
              cacheName: 'prism-feed-images',
              expiration: { maxEntries: 400, maxAgeSeconds: 30 * 24 * 3600 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            urlPattern: /^https:\/\/images\.unsplash\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'prism-photos',
              expiration: { maxEntries: 200, maxAgeSeconds: 7 * 24 * 3600 },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/i,
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'prism-fonts' },
          },
        ],
      },
    }),
  ],
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
