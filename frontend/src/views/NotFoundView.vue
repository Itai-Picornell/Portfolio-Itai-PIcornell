<template>
  <!-- CloudFront sends this page, with status 404, for any address that does not exist -->
  <main id="main" tabindex="-1" class="section-container py-32 text-center outline-none">
    <p class="text-sm font-semibold text-gray-500 tracking-widest mb-4">404</p>
    <h1 class="section-title">Page not found</h1>
    <p class="text-gray-500 max-w-md mx-auto mb-10 leading-relaxed">
      The page you are looking for does not exist or has been moved.
      <span lang="es" class="block mt-1">La página que buscas no existe o se ha movido.</span>
    </p>
    <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
      <RouterLink to="/en" class="btn-primary">Go to the portfolio</RouterLink>
      <RouterLink to="/es" class="btn-secondary" lang="es">Ver el portfolio en español</RouterLink>
    </div>
  </main>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import { useHead } from '@unhead/vue'

useHead({
    title: 'Page not found — Itai Picornell',
    meta: [{ name: 'robots', content: 'noindex, follow' }],
})
</script>
