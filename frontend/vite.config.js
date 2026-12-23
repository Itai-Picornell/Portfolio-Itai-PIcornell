import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import { copyFileSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync } from 'node:fs'
import { join, resolve } from 'node:path'

/**
 * Makes `vite preview` answer like CloudFront: it runs the same function
 * (infra/cloudfront/viewer-request.js) and sends 404.html for missing pages.
 * This way a local check sees the same as Google.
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
                    // The function redirects to the public address. Here only the path is useful.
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

export default defineConfig({
    plugins: [vue(), cloudfrontFunctionPreview()],
    resolve: {
        alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    ssgOptions: {
        script: 'async',
        formatting: 'minify',
        dirStyle: 'nested',
        // '/404' does not match any route, so it renders the error page
        includedRoutes: () => ['/', '/es', '/404'],
        // Moves the files to the places that CloudFront expects:
        //   English    → en/index.html, sent for '/' by the CloudFront Function
        //   Error page → 404.html, and index.html because the distribution uses it for errors
        onFinished() {
            const outDir = fileURLToPath(new URL('./dist', import.meta.url))
            mkdirSync(join(outDir, 'en'), { recursive: true })
            renameSync(join(outDir, 'index.html'), join(outDir, 'en', 'index.html'))
            renameSync(join(outDir, '404', 'index.html'), join(outDir, '404.html'))
            rmSync(join(outDir, '404'), { recursive: true })
            copyFileSync(join(outDir, '404.html'), join(outDir, 'index.html'))
            // Internal file of the build that should not be public
            rmSync(join(outDir, '.vite'), { recursive: true, force: true })
        },
    },
})
