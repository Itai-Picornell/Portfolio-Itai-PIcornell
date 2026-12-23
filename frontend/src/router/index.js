const HomeView = () => import('@/views/HomeView.vue')
const NotFoundView = () => import('@/views/NotFoundView.vue')

export const routes = [
    // Only for the development server. On the site, CloudFront answers / with a 301 to /en.
    { path: '/', redirect: '/en' },
    { path: '/en', name: 'home-en', component: HomeView, meta: { locale: 'en' } },
    { path: '/es', name: 'home-es', component: HomeView, meta: { locale: 'es' } },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView, meta: { locale: 'en' } },
]

export const scrollBehavior = (to, from, savedPosition) => {
    // Changing the language keeps the visitor in the same part of the page
    if (to.name.startsWith('home-') && from.name?.startsWith('home-') && to.name !== from.name) return false
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash }
    return { top: 0 }
}
