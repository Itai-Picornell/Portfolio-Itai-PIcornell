<template>
  <main id="main" tabindex="-1" class="outline-none">
    <HeroSection />
    <ExperienceEducation />
    <ProjectsGrid />
    <CertificationsSection />
  </main>
</template>

<script setup>
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useHead } from '@unhead/vue'

import HeroSection           from '@/components/HeroSection.vue'
import ExperienceEducation   from '@/components/ExperienceEducation.vue'
import ProjectsGrid          from '@/components/ProjectsGrid.vue'
import CertificationsSection from '@/components/CertificationsSection.vue'
import { profile, SITE_URL } from '@/data/profile.js'
import { buildStructuredData } from '@/data/structuredData.js'

// One address per language. English is also the default for any other language.
const HOME_URL = { en: `${SITE_URL}/en`, es: `${SITE_URL}/es` }

const route = useRoute()
const { getLocaleMessage } = useI18n()

const buildHead = (locale) => {
    const { title, description, image_alt: imageAlt } = getLocaleMessage(locale).head
    const url = HOME_URL[locale]
    return {
        htmlAttrs: { lang: locale },
        title,
        meta: [
            { name: 'description', content: description },
            // Needed when a visitor comes from the 404 page, which is noindex, without a reload
            { name: 'robots', content: 'index, follow, max-image-preview:large' },

            // Preview card in LinkedIn, WhatsApp, Slack and others
            { property: 'og:type', content: 'website' },
            { property: 'og:site_name', content: profile.name },
            { property: 'og:title', content: title },
            { property: 'og:description', content: description },
            { property: 'og:url', content: url },
            { property: 'og:image', content: profile.photo },
            { property: 'og:image:width', content: '576' },
            { property: 'og:image:height', content: '576' },
            { property: 'og:image:alt', content: imageAlt },
            { property: 'og:locale', content: locale === 'es' ? 'es_ES' : 'en_US' },

            // 'summary' is the card for square images
            { name: 'twitter:card', content: 'summary' },
            { name: 'twitter:title', content: title },
            { name: 'twitter:description', content: description },
            { name: 'twitter:image', content: profile.photo },
            { name: 'twitter:image:alt', content: imageAlt },
        ],
        link: [
            { rel: 'canonical', href: url },
            { rel: 'alternate', hreflang: 'en', href: HOME_URL.en },
            { rel: 'alternate', hreflang: 'es', href: HOME_URL.es },
            { rel: 'alternate', hreflang: 'x-default', href: HOME_URL.en },
        ],
        script: [{
            key: 'structured-data',
            type: 'application/ld+json',
            innerHTML: JSON.stringify(buildStructuredData({ locale, url, title })),
        }],
    }
}

// Plain values, not `computed`: vite-ssg renders the pages at the same time,
// and a late evaluation could give a page the texts of the other language.
const head = useHead(buildHead(route.meta.locale))

// Vue keeps this component when the visitor changes language, so the head is updated here
watch(
    () => route.meta.locale,
    (locale) => head.patch(buildHead(locale)),
)
</script>
