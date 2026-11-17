/**
 * CloudFront Function (viewer-request) — portfolio.itaipicornell.com
 *
 * Función: portfolio-root-redirect (viewer-request de la distribución
 * E1JHS6LAXCXDAM). NO se despliega con GitHub Actions: se publica a mano
 * (consola de CloudFront o `aws cloudfront update-function` + `publish-function`).
 * Runtime: cloudfront-js-2.0.
 *
 * Una única URL por idioma, la misma que declaran canonical, hreflang y sitemap:
 *   /      → inglés (x-default). La página principal NO redirige.
 *   /es    → español.
 *
 * Reescrituras internas (el visitante y Google ven 200 en la URL pedida):
 *   /      → /en/index.html   (el HTML en inglés se guarda en en/; index.html
 *                              es la página 404, documento de error de la
 *                              distribución)
 *   /es    → /es/index.html
 *
 * Redirecciones 301 (URL absoluta, conservando ?utm_…):
 *   /en, /en/, /en/index.html, /index.html → /
 *   /es/, /es/index.html                   → /es
 */
var SITE_URL = 'https://portfolio.itaipicornell.com';

function handler(event) {
    var request = event.request;
    var uri = request.uri;

    if (uri === '/') {
        request.uri = '/en/index.html';
        return request;
    }
    if (uri === '/es') {
        request.uri = '/es/index.html';
        return request;
    }

    var query = queryString(request.querystring);

    if (uri === '/index.html' || /^\/en(\/|\/index\.html)?$/.test(uri)) {
        return redirect(SITE_URL + '/' + query);
    }
    if (/^\/es\/(index\.html)?$/.test(uri)) {
        return redirect(SITE_URL + '/es' + query);
    }

    // Resto: directorios → su index.html; rutas sin extensión → <ruta>/index.html.
    // Lo que no existe en S3 devuelve 403 y CloudFront sirve la página 404.
    if (uri.endsWith('/')) {
        request.uri = uri + 'index.html';
    } else if (uri.indexOf('.') === -1) {
        request.uri = uri + '/index.html';
    }
    return request;
}

function queryString(querystring) {
    var parts = [];
    for (var key in querystring) {
        var entry = querystring[key];
        var values = entry.multiValue ? entry.multiValue : [entry];
        for (var i = 0; i < values.length; i++) {
            parts.push(values[i].value === '' ? key : key + '=' + values[i].value);
        }
    }
    return parts.length ? '?' + parts.join('&') : '';
}

function redirect(location) {
    return {
        statusCode: 301,
        statusDescription: 'Moved Permanently',
        headers: {
            location: { value: location },
            'cache-control': { value: 'public, max-age=3600' },
        },
    };
}
