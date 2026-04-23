import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
    // Multi-page app — each .html file is an entry point
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                features: resolve(__dirname, 'features.html'),
                howItWorks: resolve(__dirname, 'how-it-works.html'),
                showcase: resolve(__dirname, 'showcase.html'),
                testimonials: resolve(__dirname, 'testimonials.html'),
                privacy: resolve(__dirname, 'privacy.html'),
            }
        },
        outDir: 'dist',
        // Keep asset names readable
        assetsDir: 'assets',
    },
    // Dev server config
    server: {
        port: 5173,
        host: true,
        open: true,
    },
    // Preview (post-build) server
    preview: {
        port: 4173,
        open: true,
    }
})
