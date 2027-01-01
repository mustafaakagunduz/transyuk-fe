import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';

// Next.js'teki /api/[...path] proxy route'unun karşılığı.
// Geliştirmede Vite dev server, production'da vercel.json / nginx.conf bu işi yapar.
const DEFAULT_API_PROXY_TARGET = 'http://navlun-api-env.eba-isp5uwb8.eu-north-1.elasticbeanstalk.com';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '');
    const proxyTarget = env.API_PROXY_TARGET || DEFAULT_API_PROXY_TARGET;

    return {
        plugins: [react(), tailwindcss()],
        resolve: {
            alias: {
                '@': path.resolve(import.meta.dirname, './src'),
            },
        },
        server: {
            port: 3000,
            proxy: {
                '/api': { target: proxyTarget, changeOrigin: true },
            },
        },
        preview: {
            port: 3000,
            proxy: {
                '/api': { target: proxyTarget, changeOrigin: true },
            },
        },
    };
});
