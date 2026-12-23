<template>
  <div id="app-wrapper" class="min-h-screen bg-dark-900">
    <!-- First stop with the keyboard: jumps over the menu -->
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2
             focus:rounded-lg focus:bg-gray-900 focus:text-white focus:text-sm focus:font-medium"
      @click.prevent="skipToContent"
    >
      {{ $t('nav.skip') }}
    </a>

    <Navbar />

    <div class="min-h-[min(85vh,60rem)] flex flex-col justify-center">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </div>

    <Footer />
  </div>
</template>

<script setup>
import { useHead } from '@unhead/vue'
import interFont from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url'
import Navbar from '@/components/Navbar.vue'
import Footer from '@/components/Footer.vue'

// The browser asks for the font at once, without waiting for the CSS
useHead({
    link: [{ rel: 'preload', href: interFont, as: 'font', type: 'font/woff2', crossorigin: '' }],
})

const skipToContent = () => document.getElementById('main')?.focus()
</script>

<style>
.page-enter-active,
.page-leave-active {
  transition: opacity 1s ease, transform 1s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
