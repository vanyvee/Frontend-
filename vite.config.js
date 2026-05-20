import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import VueRouter from 'unplugin-vue-router/vite';
import vue from '@vitejs/plugin-vue';
import Components from 'unplugin-vue-components/vite';
import AutoImport from 'unplugin-auto-import/vite';
import { VitePWA } from 'vite-plugin-pwa';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({

    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
        },
    },

    plugins: [

        VueRouter({
            routesFolder: 'src/pages',
        }),

        vue(),

        Components({
            dirs: ['src/components'],
            dts: true,
        }),

        AutoImport({
            imports: [
                'vue',
                'vue-router',
                'pinia',
                '@vueuse/core',
            ],
            dts: true,
        }),

        VitePWA({
            registerType: 'autoUpdate',
            manifest: {
                name: 'EateryPOS',
                short_name: 'EateryPOS',
                theme_color: '#ffffff',
                icons: [
                    { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
                    { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
                ],
            },
            workbox: {
                globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
            },
        }),

        tailwindcss(),
    ],

    build: {
        rollupOptions: {
            output: {
                manualChunks: {
                    vendor: ['vue', 'vue-router', 'axios', 'pinia'],
                    gsap: ['gsap'],
                    vueuse: ['@vueuse/core'],
                },
            },
        },
    },

    server: {
        port: 5173,
    },

});
