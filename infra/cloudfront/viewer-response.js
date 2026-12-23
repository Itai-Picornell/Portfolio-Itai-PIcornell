/**
 * Adds three security headers to every page. The Free plan of CloudFront does
 * not allow custom header policies, so a function adds them.
 *
 * The site only loads its own files. If somebody managed to insert a script from
 * another place, the browser would refuse to run it.
 */
var CONTENT_SECURITY_POLICY = [
    "default-src 'none'",
    "script-src 'self'",
    "style-src 'self'",
    "img-src 'self'",
    "font-src 'self'",
    "connect-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
].join('; ');

function handler(event) {
    var headers = event.response.headers;
    headers['content-security-policy'] = { value: CONTENT_SECURITY_POLICY };
    // Other sites that open this one cannot control its window
    headers['cross-origin-opener-policy'] = { value: 'same-origin' };
    headers['permissions-policy'] = { value: 'camera=(), geolocation=(), microphone=()' };
    return event.response;
}
