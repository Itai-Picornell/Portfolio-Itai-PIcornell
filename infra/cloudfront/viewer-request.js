/**
 * One address per language, the same that the pages, the sitemap and hreflang use:
 *   /en  → English, the default. The root (/) sends every visitor here.
 *   /es  → Spanish.
 *
 * Any other form of those addresses gets one 301 and keeps its query (?utm_...).
 * Missing files get a 403 from S3, and CloudFront sends the 404 page.
 */
var SITE_URL = 'https://portfolio.itaipicornell.com';

function handler(event) {
    var request = event.request;
    var uri = request.uri;

    var query = queryString(request.querystring);

    if (uri === '/' || uri === '/index.html') {
        return redirect(SITE_URL + '/en' + query);
    }

    // /en/ and /en/index.html → /en, and the same for /es
    var page = uri.match(/^\/(en|es)\/(index\.html)?$/);
    if (page) {
        return redirect(SITE_URL + '/' + page[1] + query);
    }

    // Folders and addresses without extension: use their index.html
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
            // If browsers kept an old redirect, a change here could send them in circles
            'cache-control': { value: 'no-cache' },
        },
    };
}
