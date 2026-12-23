import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes, scrollBehavior } from './router'
import { createAppI18n } from './i18n'

// Fonts from our own domain: with Google Fonts, Google would get the IP of every visitor
import '@fontsource-variable/inter'
import '@fontsource/jetbrains-mono/latin-400.css'
import './assets/main.css'

// The build writes one HTML file per page. In the browser it works as a normal Vue app.
export const createApp = ViteSSG(
    App,
    { routes, scrollBehavior },
    ({ app, router }) => {
        const i18n = createAppI18n()
        app.use(i18n)

        router.beforeEach((to) => {
            i18n.global.locale.value = to.meta.locale
        })
    },
)
