# Portfolio Itai Picornell

Vue 3 + vite-ssg, desplegado en S3 + CloudFront (ver `.github/workflows/deploy.yml`).
El código de la app vive en `frontend/`.

## SEO / `/seo-check`

- Producción: `https://portfolio.itaipicornell.com` — usar como `--compare`.
- Auditar SIEMPRE el build SSG, nunca `npm run dev` (dev es una SPA con el HTML
  vacío y daría falsos `THIN_INITIAL_HTML`):
  `cd frontend && npm run seo:serve` → `http://localhost:4173`.
- Rutas indexables: `/en` y `/es` (SIN barra final: canonical, hreflang,
  sitemap, JSON-LD y enlaces internos deben coincidir).
- La única redirección del sitio es el 301 del servidor: `/`, `/index.html`,
  `/en/` y `/es/` → URL absoluta sin barra, conservando `?utm_…`. Lo genera la
  CloudFront Function `portfolio-root-redirect`
  (`infra/cloudfront/viewer-request.js`, se publica a mano, no con el deploy).
  La app NO debe redirigir por su cuenta (ni meta refresh ni `window.location`):
  Google lo cuenta como una redirección más (la antigua página de error con
  meta refresh aparecía como "Movido (otro)" en las estadísticas de rastreo).
- Página 404: `NotFoundView` (noindex). El build la escribe en `dist/404.html` y
  en `dist/index.html`, que es el documento de error de CloudFront (403/404 →
  `/index.html` con estado 404).
- No usar `100vh` sin tope en secciones (usar `min-h-[min(100vh,60rem)]`): el
  renderizador de Google usa una ventana de miles de píxeles de alto y la
  captura salía en blanco.
- `vite preview` ejecuta la misma función y devuelve 404 + `404.html` para lo
  que no existe (plugin en `vite.config.js`): local y producción se comportan
  igual.
- Ejemplo: `/seo-check http://localhost:4173 https://portfolio.itaipicornell.com /en /es /`
