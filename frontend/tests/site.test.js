/**
 * Comprueba las dos piezas que, si se desajustan, dejan la portada sin indexar:
 *   1. La CloudFront Function (infra/cloudfront/viewer-request.js).
 *   2. El HTML que genera el build: idioma, canonical y robots de cada página.
 *
 * Ejecutar después del build: `npm run build && npm test` (el deploy lo hace así).
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
const SITE = 'https://portfolio.itaipicornell.com'

// Igual que el plugin de `vite preview` en vite.config.js
const handler = new Function(`${read('../../infra/cloudfront/viewer-request.js')}; return handler`)()
const run = (uri, querystring = {}) => handler({ request: { uri, querystring } })

test('CloudFront Function: sirve cada idioma desde su HTML', () => {
    assert.equal(run('/').uri, '/en/index.html')
    assert.equal(run('/es').uri, '/es/index.html')
    assert.equal(run('/Perfil.jpg').uri, '/Perfil.jpg')
    assert.equal(run('/no-existe').uri, '/no-existe/index.html')
})

test('CloudFront Function: 301 a la URL canónica, conservando la query', () => {
    for (const uri of ['/en', '/en/', '/en/index.html', '/index.html']) {
        const res = run(uri)
        assert.equal(res.statusCode, 301, uri)
        assert.equal(res.headers.location.value, `${SITE}/`, uri)
    }
    for (const uri of ['/es/', '/es/index.html']) {
        assert.equal(run(uri).headers.location.value, `${SITE}/es`, uri)
    }
    const utm = run('/en', { utm_source: { value: 'linkedin' }, ref: { value: '' } })
    assert.equal(utm.headers.location.value, `${SITE}/?utm_source=linkedin&ref`)
})

test('build: cada idioma tiene su lang, título, canonical e index', () => {
    const pages = [
        { file: '../dist/en/index.html', lang: 'en', url: `${SITE}/`, i18n: '../src/i18n/en.json' },
        { file: '../dist/es/index.html', lang: 'es', url: `${SITE}/es`, i18n: '../src/i18n/es.json' },
    ]
    for (const { file, lang, url, i18n } of pages) {
        const html = read(file)
        const title = JSON.parse(read(i18n)).head.title.replaceAll('&', '&amp;')
        assert.match(html, new RegExp(`<html lang="${lang}"`), file)
        assert.ok(html.includes(`<title>${title}</title>`), `${file}: título en ${lang}`)
        assert.ok(html.includes(`<link rel="canonical" href="${url}">`), `${file}: canonical ${url}`)
        assert.ok(html.includes('<meta name="robots" content="index, follow'), `${file}: indexable`)
        assert.ok(!html.includes('noindex'), `${file}: sin noindex`)
    }
})

test('build: los textos de cada página están en su idioma', () => {
    // vite-ssg renderiza en paralelo: con un i18n compartido se colaban textos del otro idioma
    const nav = (lang) => JSON.parse(read(`../src/i18n/${lang}.json`)).nav.projects
    for (const [file, lang, other] of [['../dist/en/index.html', 'en', 'es'], ['../dist/es/index.html', 'es', 'en']]) {
        const html = read(file)
        assert.ok(html.includes(`>${nav(lang)}<`), `${file}: menú en ${lang}`)
        assert.ok(!html.includes(`>${nav(other)}<`), `${file}: sin menú en ${other}`)
    }
})

test('build: JSON-LD válido, con Person y ProfilePage enlazados', () => {
    for (const file of ['../dist/en/index.html', '../dist/es/index.html']) {
        const blocks = [...read(file).matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
            .map(([, json]) => JSON.parse(json))
        const person = blocks.find((b) => b['@type'] === 'Person')
        const profile = blocks.find((b) => b['@type'] === 'ProfilePage')
        assert.ok(person && profile, `${file}: Person y ProfilePage`)
        assert.equal(profile.mainEntity['@id'], person['@id'], `${file}: ProfilePage apunta a Person`)
    }
})

test('sitemap: contiene exactamente las páginas indexables', () => {
    const locs = [...read('../public/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => loc)
    assert.deepEqual(locs.sort(), [`${SITE}/`, `${SITE}/es`])
})

test('build: la página 404 (index.html y 404.html) es noindex y no tiene canonical', () => {
    for (const file of ['../dist/index.html', '../dist/404.html']) {
        const html = read(file)
        assert.ok(html.includes('<meta name="robots" content="noindex'), file)
        assert.ok(!html.includes('rel="canonical"'), file)
    }
})
