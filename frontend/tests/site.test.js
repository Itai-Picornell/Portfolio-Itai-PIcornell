/**
 * Checks the two things that would take the site out of Google if they broke:
 * the CloudFront Function and the HTML of each page.
 *
 * Run it after the build: npm run build && npm test
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
const SITE = 'https://portfolio.itaipicornell.com'
const PAGES = [
    { file: '../dist/en/index.html', lang: 'en', other: 'es', url: `${SITE}/` },
    { file: '../dist/es/index.html', lang: 'es', other: 'en', url: `${SITE}/es` },
]
const texts = (lang) => JSON.parse(read(`../src/i18n/${lang}.json`))

// Same way to load it as the `vite preview` plugin in vite.config.js
const handler = new Function(`${read('../../infra/cloudfront/viewer-request.js')}; return handler`)()
const run = (uri, querystring = {}) => handler({ request: { uri, querystring } })

test('CloudFront Function: serves each language from its HTML file', () => {
    assert.equal(run('/').uri, '/en/index.html')
    assert.equal(run('/es').uri, '/es/index.html')
    assert.equal(run('/Perfil.jpg').uri, '/Perfil.jpg')
    assert.equal(run('/missing').uri, '/missing/index.html')
})

test('CloudFront Function: 301 to the canonical address, keeping the query', () => {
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

test('build: each page has its language, title and canonical, and can be indexed', () => {
    for (const { file, lang, url } of PAGES) {
        const html = read(file)
        const title = texts(lang).head.title.replaceAll('&', '&amp;')
        assert.match(html, new RegExp(`<html lang="${lang}"`), file)
        assert.ok(html.includes(`<title>${title}</title>`), `${file}: title in ${lang}`)
        assert.ok(html.includes(`<link rel="canonical" href="${url}">`), `${file}: canonical ${url}`)
        assert.ok(html.includes('<meta name="robots" content="index, follow'), `${file}: can be indexed`)
        assert.ok(!html.includes('noindex'), `${file}: no noindex`)
    }
})

test('build: the texts of each page are in its language', () => {
    for (const { file, lang, other } of PAGES) {
        const html = read(file)
        assert.ok(html.includes(`>${texts(lang).nav.projects}<`), `${file}: menu in ${lang}`)
        assert.ok(!html.includes(`>${texts(other).nav.projects}<`), `${file}: no menu in ${other}`)
    }
})

test('build: the structured data links the page to the person', () => {
    for (const { file, url } of PAGES) {
        const [, json] = read(file).match(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)
        const graph = JSON.parse(json)['@graph']
        const person = graph.find((node) => node['@type'] === 'Person')
        const page = graph.find((node) => node['@type'] === 'ProfilePage')
        assert.equal(page.url, url, file)
        assert.equal(page.mainEntity['@id'], person['@id'], file)
        assert.ok(person.hasCredential.every(({ url }) => url), `${file}: certifications with a link`)
    }
})

test('sitemap: has exactly the pages that can be indexed', () => {
    const locs = [...read('../public/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => loc)
    assert.deepEqual(locs.sort(), PAGES.map(({ url }) => url))
})

test('build: the error page is noindex and has no canonical', () => {
    for (const file of ['../dist/index.html', '../dist/404.html']) {
        const html = read(file)
        assert.ok(html.includes('<meta name="robots" content="noindex'), file)
        assert.ok(!html.includes('rel="canonical"'), file)
    }
})
