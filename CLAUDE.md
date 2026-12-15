# Portfolio Itai Picornell

Vue 3 + vite-ssg, desplegado en S3 + CloudFront (ver `.github/workflows/deploy.yml`).
El código de la app vive en `frontend/`.

## SEO / `/seo-check`

- Producción: `https://portfolio.itaipicornell.com` — usar como `--compare`.
- Auditar SIEMPRE el build SSG, nunca `npm run dev` (dev es una SPA con el HTML
  vacío y daría falsos `THIN_INITIAL_HTML`):
  `cd frontend && npm run seo:serve` → `http://localhost:4173`.
- Rutas indexables: `/` (inglés, x-default) y `/es` (español). Canonical,
  hreflang, sitemap, JSON-LD y enlaces internos deben usar exactamente esas URLs.
- La página principal NO redirige (Google marcaba "Error de redirección" en la
  raíz cuando hacía 301 a `/en`). Las únicas redirecciones son 301 del servidor,
  con URL absoluta y conservando `?utm_…`: `/en`, `/en/`, `/index.html` → `/` y
  `/es/` → `/es`. Las genera la CloudFront Function `portfolio-root-redirect`
  (`infra/cloudfront/viewer-request.js`, se publica a mano, no con el deploy),
  que además sirve `/` desde `en/index.html` y `/es` desde `es/index.html`.
  Código y función deben publicarse a la vez: por separado se contradicen.
  La app NO debe redirigir por su cuenta (ni meta refresh ni `window.location`).
- Página 404: `NotFoundView` (noindex). El build la escribe en `dist/404.html` y
  en `dist/index.html`, que es el documento de error de CloudFront (403/404 →
  `/index.html` con estado 404).
- No usar `100vh` sin tope en secciones (usar `min-h-[min(100vh,60rem)]`): el
  renderizador de Google usa una ventana de miles de píxeles de alto y la
  captura salía en blanco.
- `vite preview` ejecuta la misma función y devuelve 404 + `404.html` para lo
  que no existe (plugin en `vite.config.js`): local y producción se comportan
  igual.
- Ejemplo: `/seo-check http://localhost:4173 https://portfolio.itaipicornell.com / /es /en`

## Tests

- `cd frontend && npm run build && npm test`: comprueba la CloudFront Function,
  el `lang`, los textos, título, canonical, robots y JSON-LD de cada página del
  build, y que el sitemap tenga exactamente las páginas indexables
  (`frontend/tests/site.test.js`). El deploy los ejecuta antes de subir nada.
- vue-i18n se crea una vez por app (`createAppI18n`): vite-ssg renderiza páginas
  en paralelo y una instancia compartida podía mezclar idiomas entre páginas.

## Privacidad

- Las fuentes (Inter, JetBrains Mono) se sirven desde el propio dominio con
  `@fontsource`. No volver a Google Fonts: envía la IP de cada visitante a Google
  sin consentimiento.
