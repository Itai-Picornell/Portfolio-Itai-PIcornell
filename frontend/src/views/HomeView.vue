<template>
  <main>
    <HeroSection />
    <ExperienceEducation />
    <ProjectsGrid />
    <CertificationsSection />
  </main>
</template>

<script setup>
/**
 * HomeView.vue — Vista principal compartida por / (inglés) y /es.
 * Establece el locale de i18n basado en la ruta y construye el <head> localizado.
 *
 * Notas SSG:
 *   - Los strings del <head> se resuelven SÍNCRONAMENTE y se pasan a useHead
 *     como valores planos. Si se pasaran como `computed`, unhead los evaluaría
 *     tarde y todas las rutas heredarían el locale del último render.
 *   - Al cambiar de idioma sin recargar (/ ↔ /es) Vue reutiliza este componente,
 *     así que el <head> se recalcula con `patch()` al cambiar la ruta.
 */
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useHead } from '@unhead/vue'

import HeroSection           from '@/components/HeroSection.vue'
import ExperienceEducation   from '@/components/ExperienceEducation.vue'
import ProjectsGrid          from '@/components/ProjectsGrid.vue'
import CertificationsSection from '@/components/CertificationsSection.vue'

const SITE_URL = 'https://portfolio.itaipicornell.com'
const IMAGE_URL = `${SITE_URL}/Perfil.jpg`
const SITE_NAME = 'Itai Picornell'
// Inglés en la raíz (x-default), español en /es
const HOME_URL = { en: `${SITE_URL}/`, es: `${SITE_URL}/es` }

const route = useRoute()
const { locale: i18nLocale, getLocaleMessage } = useI18n()

/**
 * <head> completo para un idioma, leído directamente del catálogo de mensajes.
 * @param {'en'|'es'} locale
 */
const buildHead = (locale) => {
    const { title, description, image_alt: imageAlt } = getLocaleMessage(locale).head
    const canonical = HOME_URL[locale] || HOME_URL.en
    return {
        htmlAttrs: { lang: locale === 'es' ? 'es' : 'en' },
        title,
        meta: [
            { name: 'description', content: description },
            // Explícito: al llegar desde la página 404 (noindex) sin recargar,
            // la etiqueta debe volver a su valor indexable.
            { name: 'robots', content: 'index, follow, max-image-preview:large' },

            // Open Graph (Facebook, LinkedIn, WhatsApp, Slack, etc.)
            { property: 'og:type', content: 'website' },
            { property: 'og:site_name', content: SITE_NAME },
            { property: 'og:title', content: title },
            { property: 'og:description', content: description },
            { property: 'og:url', content: canonical },
            { property: 'og:image', content: IMAGE_URL },
            { property: 'og:image:width', content: '576' },
            { property: 'og:image:height', content: '576' },
            { property: 'og:image:alt', content: imageAlt },
            { property: 'og:locale', content: locale === 'es' ? 'es_ES' : 'en_US' },

            // Twitter / X Card. 'summary' encaja con imagen cuadrada (576x576).
            // Cambiar a 'summary_large_image' si se sustituye Perfil.jpg por
            // un banner 1200x630 con marca personal.
            { name: 'twitter:card', content: 'summary' },
            { name: 'twitter:title', content: title },
            { name: 'twitter:description', content: description },
            { name: 'twitter:image', content: IMAGE_URL },
            { name: 'twitter:image:alt', content: imageAlt },
        ],
        link: [
            { rel: 'canonical', href: canonical },
            { rel: 'alternate', hreflang: 'en', href: HOME_URL.en },
            { rel: 'alternate', hreflang: 'es', href: HOME_URL.es },
            { rel: 'alternate', hreflang: 'x-default', href: HOME_URL.en },
        ],
        // La portada es la página de perfil de la persona del JSON-LD de index.html
        script: [{
            key: 'profile-page',
            type: 'application/ld+json',
            innerHTML: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'ProfilePage',
                url: canonical,
                name: title,
                inLanguage: locale,
                mainEntity: { '@id': `${SITE_URL}/#person` },
            }),
        }],
    }
}

// Locale derivado de la ruta — síncrono, evaluado al instanciar el componente
const routeLocale = route.meta?.locale || 'en'
i18nLocale.value = routeLocale
const head = useHead(buildHead(routeLocale))

watch(
    () => route.meta?.locale,
    (locale) => {
        if (locale) head.patch(buildHead(locale))
    },
)
</script>
