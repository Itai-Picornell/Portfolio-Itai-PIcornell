/**
 * Configuración de rutas de Vue Router.
 *
 * Arquitectura i18n:
 *   - '/'    → HomeView en inglés (URL canónica y x-default). No redirige.
 *   - '/es'  → HomeView en español.
 *   - '/en'  → en producción no llega a la app: la CloudFront Function devuelve
 *               301 a '/'. La ruta existe solo para la navegación interna.
 *   - resto  → NotFoundView (CloudFront la sirve con estado 404).
 *
 * La app no hace ninguna redirección de documento (ni meta refresh ni
 * window.location): las únicas redirecciones del sitio son los 301 del servidor.
 *
 * vite-ssg pre-renderiza '/', '/es' y la página 404 como HTML estático.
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
    {
        path: '/en',
        redirect: '/',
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
