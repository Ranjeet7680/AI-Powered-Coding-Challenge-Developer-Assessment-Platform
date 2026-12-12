import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin, type ResolvedConfig } from 'vite'
import { normalizeAdSensePublisherId } from './src/utils/adSensePublisher.ts'

function adSenseVerification(): Plugin {
  let config: ResolvedConfig
  let publisherId: string | null

  return {
    name: 'codefab-adsense-verification',
    configResolved(resolvedConfig) {
      config = resolvedConfig
      publisherId = normalizeAdSensePublisherId(config.env.VITE_ADSENSE_PUBLISHER_ID)
    },
    transformIndexHtml(html) {
      if (!publisherId || html.includes('name="google-adsense-account"')) return
      return [{ tag: 'meta', attrs: { name: 'google-adsense-account', content: publisherId }, injectTo: 'head' }]
    },
    generateBundle() {
      if (!publisherId) return
      const existing = readFileSync(join(config.publicDir, 'ads.txt'), 'utf8').trimEnd()
      const entry = `google.com, ${publisherId.slice(3)}, DIRECT, f08c47fec0942fa0`
      if (existing.includes(entry)) return
      this.emitFile({ type: 'asset', fileName: 'ads.txt', source: `${existing}\n${entry}\n` })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    adSenseVerification(),
  ],
  build: {
    target: 'es2020',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-router-dom') || id.includes('react-dom') || id.includes('/react/')) {
              return 'vendor-react';
            }
            if (id.includes('framer-motion')) {
              return 'vendor-motion';
            }
            if (id.includes('recharts') || id.includes('d3-')) {
              return 'vendor-charts';
            }
            if (id.includes('lucide-react')) {
              return 'vendor-icons';
            }
            if (id.includes('@monaco-editor') || id.includes('monaco-editor')) {
              return 'vendor-monaco';
            }
          }
          return undefined;
        },
      },
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
})
