import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import { copyFileSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync } from 'node:fs'
import { join, resolve } from 'node:path'

/**
 * Ejecuta en `vite preview` la misma CloudFront Function que producción
 * (infra/cloudfront/viewer-request.js): redirects 301 y reescrituras de
 * / → /en/index.html, y devuelve 404 + 404.html para lo que no existe, igual
 * que la página de error de CloudFront. Así las auditorías SEO locales ven lo
 * mismo que Googlebot.
 */
function cloudfrontFunctionPreview() {
    return {
        name: 'cloudfront-function-preview',
        configurePreviewServer(server) {
            const outDir = resolve(server.config.root, server.config.build.outDir)
            const source = readFileSync(
                fileURLToPath(new URL('../infra/cloudfront/viewer-request.js', import.meta.url)),
                'utf8',
            )
            const handler = new Function(`${source}; return handler`)()

            server.middlewares.use((req, res, next) => {
                const [uri, query = ''] = req.url.split('?')
                const querystring = {}
                for (const pair of query.split('&').filter(Boolean)) {
                    const [key, ...value] = pair.split('=')
                    querystring[key] = { value: value.join('=') }
                }
                const result = handler({ request: { uri, querystring } })
                if (result.statusCode) {
                    // La función redirige a la URL absoluta de producción; en local, a la ruta
                    res.statusCode = result.statusCode
                    res.setHeader('Location', result.headers.location.value.replace(/^https?:\/\/[^/]+/, ''))
                    return res.end()
                }
                if (!existsSync(join(outDir, decodeURIComponent(result.uri)))) {
                    res.statusCode = 404
                    res.setHeader('Content-Type', 'text/html; charset=utf-8')
                    return res.end(readFileSync(join(outDir, '404.html')))
                }
                req.url = result.uri + (query ? `?${query}` : '')
                next()
            })
        },
    }
}

/**
 * Configuración principal de Vite + vite-ssg.
 *
 * vite-ssg pre-renderiza explícitamente las rutas listadas en `includedRoutes`,
 * generando un HTML completo para cada idioma (inglés en '/') más la página 404.
 */
export default defineConfig({
    plugins: [
        // Plugin oficial de Vue para Vite (soporte de SFC .vue)
        vue(),
        cloudfrontFunctionPreview(),
    ],
    resolve: {
        alias: {
            // Alias '@' apunta a la carpeta src/ para imports más limpios
            '@': fileURLToPath(new URL('./src', import.meta.url)),
        },
    },
    // Opciones de SSG: rutas a prerenderizar en build time
    ssgOptions: {
        script: 'async',
        formatting: 'minify',
        // 'nested' genera dist/es/index.html (en lugar de es.html).
        dirStyle: 'nested',
        // Cada ruta genera su propio HTML completo con sus meta tags.
        // '/404' cae en la ruta catch-all y genera la página de error.
        includedRoutes() {
            return ['/', '/es', '/404']
        },
        // Reorganiza la salida para S3 + CloudFront:
        //   - Inglés ('/')  → en/index.html. La CloudFront Function lo sirve en '/'.
        //   - Página 404    → 404.html e index.html (documento de error de la
        //                     distribución: 403/404 → /index.html con estado 404).
        onFinished() {
            const outDir = fileURLToPath(new URL('./dist', import.meta.url))
            mkdirSync(join(outDir, 'en'), { recursive: true })
            renameSync(join(outDir, 'index.html'), join(outDir, 'en', 'index.html'))
            renameSync(join(outDir, '404', 'index.html'), join(outDir, '404.html'))
            rmSync(join(outDir, '404'), { recursive: true })
            copyFileSync(join(outDir, '404.html'), join(outDir, 'index.html'))
            // Manifiesto interno del build: no debe publicarse (el deploy borra del bucket lo que no está en dist)
            rmSync(join(outDir, '.vite'), { recursive: true, force: true })
        },
    },
    build: {
        outDir: 'dist',
        sourcemap: false,
        chunkSizeWarningLimit: 1000,
    },
})
