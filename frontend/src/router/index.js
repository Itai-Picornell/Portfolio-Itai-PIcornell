/**
 * Configuración de rutas de Vue Router.
 *
 * Arquitectura i18n:
 *   - '/en'  → HomeView con locale='en' (URL canónica)
 *   - '/es'  → HomeView con locale='es'
 *   - '/'    → en producción no llega a la app: la CloudFront Function devuelve
 *               301 a /en. La ruta existe solo como red de seguridad y resuelve
 *               a /en dentro del router (History API, sin recargar la página).
 *   - resto  → NotFoundView (CloudFront la sirve con estado 404).
 *
 * La app no hace ninguna redirección de documento (ni meta refresh ni
 * window.location): la única redirección del sitio es el 301 del servidor.
 *
 * vite-ssg pre-renderiza /en, /es y la página 404 como HTML estático.
 */

// Importación lazy (mejora el tiempo de carga inicial)
const HomeView = () => import('@/views/HomeView.vue')
const NotFoundView = () => import('@/views/NotFoundView.vue')

/**
 * Array de rutas. vite-ssg lo consume directamente.
 */
export const routes = [
    {
        path: '/',
        redirect: '/en',
    },
    {
        path: '/en',
        name: 'home-en',
        component: HomeView,
        meta: {
            locale: 'en',
        },
    },
    {
        path: '/es',
        name: 'home-es',
        component: HomeView,
        meta: {
            locale: 'es',
        },
    },
    // Cualquier otra URL: página 404
    {
        path: '/:pathMatch(.*)*',
        name: 'not-found',
        component: NotFoundView,
        meta: {
            locale: 'en',
        },
    },
]

/**
 * Scroll behavior compartido por todas las rutas.
 */
export const scrollBehavior = (to, from, savedPosition) => {
    // Language switch (home-en <-> home-es): same page, just another locale —
    // keep the current scroll position instead of jumping to the top.
    if (
        from &&
        to.name?.startsWith('home-') &&
        from.name?.startsWith('home-') &&
        to.name !== from.name
    ) {
        return false
    }
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
}
