import {defineConfig, loadEnv} from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'

export default defineConfig(({mode}) => {
    const env = loadEnv(mode, import.meta.dirname, '')

    return {
        plugins: [
            react(),
            // import {ReactComponent as Icon} from './icon.svg'
            svgr({include: '**/*.svg', svgrOptions: {exportType: 'named'}}),
        ],
        build: {
            // urialt serves a copy of the build: /static is its folder for files, /assets holds its uploaded images
            outDir: 'build',
            assetsDir: 'static',
        },
        server: {
            port: 3000,
            proxy: {
                '/api': env.DEV_API_UPSTREAM || 'http://127.0.0.1:5000',
            },
        },
        test: {
            environment: 'jsdom',
            setupFiles: './src/setupTests.js',
        },
    }
})
