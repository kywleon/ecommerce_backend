import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
    server: {
        host: '127.0.0.1',
        port: 5174,
        strictPort: true,
        cors: true,
        origin: 'http://127.0.0.1:5174',
        hmr: {
            host: '127.0.0.1', // 👈 强制 HMR 用 IPv4
        },
    },
    // server: {
    //     host: '0.0.0.0',
    //     port: 5173,
    //     strictPort: true,
    //     cors: true,
    //     hmr: {
    //         host: 'localhost',
    //         port: 5174,
    //         clientPort: 5174,
    //         protocol: 'ws',
    //     },
    //     origin: 'http://localhost:5174',
    // },
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
        }),
        tailwindcss(),
        vue()
    ],
    resolve: {
        alias: {
        '@': path.resolve(__dirname, 'resources/js'),
        },
    },
});
