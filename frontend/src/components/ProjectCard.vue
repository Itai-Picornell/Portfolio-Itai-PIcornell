<template>
  <article
    class="card group flex flex-col overflow-hidden h-full"
    :aria-label="$t('projects_section.aria_card', { title: project.title[locale] })"
  >
    <div
      class="relative h-[420px] overflow-hidden bg-white cursor-zoom-in"
      @click="openLightbox"
    >
      <img
        :src="project.image"
        :alt="$t('projects_section.diagram_alt', { title: project.title[locale] })"
        :width="project.imageWidth"
        :height="project.imageHeight"
        class="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />

      <!-- Buttons shown on hover and with the keyboard -->
      <div
        class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100
               transition-opacity duration-300 flex items-center justify-center gap-4"
      >
        <button
          class="p-3 rounded-full glass text-gray-900 hover:text-gray-600 hover:scale-110 transition-all duration-200"
          :aria-label="$t('projects_section.aria_expand', { title: project.title[locale] })"
          @click.stop="openLightbox"
        >
          <AppIcon name="expand" class="w-5 h-5" />
        </button>

        <a
          v-if="project.githubUrl"
          :href="project.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="p-3 rounded-full glass text-gray-900 hover:text-gray-600 hover:scale-110 transition-all duration-200"
          :aria-label="$t('projects_section.aria_github', { title: project.title[locale] })"
          @click.stop
        >
          <AppIcon name="github" class="w-5 h-5" />
        </a>

        <a
          v-if="project.liveUrl"
          :href="project.liveUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="p-3 rounded-full glass text-gray-900 hover:text-gray-600 hover:scale-110 transition-all duration-200"
          :aria-label="$t('projects_section.aria_live', { title: project.title[locale] })"
          @click.stop
        >
          <AppIcon name="external" class="w-5 h-5" />
        </a>
      </div>

      <div class="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span class="text-xs text-white/70 bg-black/40 rounded px-2 py-0.5">
          {{ $t('projects_section.click_expand') }}
        </span>
      </div>
    </div>

    <div class="flex flex-col flex-1 p-6">
      <h3 class="text-lg font-bold text-gray-900 mb-2 group-hover:text-gray-500 transition-colors duration-200">
        {{ project.title[locale] }}
      </h3>

      <p class="text-gray-500 text-sm leading-relaxed mb-4 flex-1">
        {{ project.description[locale] }}
      </p>

      <div class="flex flex-wrap gap-2 mt-auto">
        <span
          v-for="tech in project.technologies"
          :key="tech"
          class="tech-badge"
        >
          {{ tech }}
        </span>
      </div>

      <!-- Touch screens have no hover, so the links are here too -->
      <div
        v-if="project.githubUrl || project.liveUrl"
        class="flex gap-3 mt-4 pt-4 border-t border-gray-100 md:hidden"
      >
        <a
          v-if="project.githubUrl"
          :href="project.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors duration-200"
        >
          <AppIcon name="github" class="w-4 h-4" />
          {{ $t('projects_section.btn_code') }}
        </a>
        <a
          v-if="project.liveUrl"
          :href="project.liveUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors duration-200"
        >
          <AppIcon name="external" class="w-4 h-4" />
          {{ $t('projects_section.btn_view') }}
        </a>
      </div>
    </div>
  </article>

  <!-- Full-size diagram -->
  <Teleport to="body">
    <Transition name="lightbox">
      <div
        v-if="lightboxOpen"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 md:p-8"
        role="dialog"
        aria-modal="true"
        :aria-label="project.title[locale]"
        @click="closeLightbox"
      >
        <button
          ref="closeButton"
          class="absolute top-4 right-4 text-white/70 hover:text-white transition-colors duration-200 p-2"
          :aria-label="$t('projects_section.lightbox_close')"
          @click="closeLightbox"
        >
          <AppIcon name="close" class="w-8 h-8" />
        </button>

        <div class="max-w-7xl w-full max-h-full flex flex-col items-center gap-4" @click.stop>
          <p class="text-white/60 text-sm">
            {{ project.title[locale] }} — {{ $t('projects_section.lightbox_subtitle') }}
          </p>
          <img
            :src="project.image"
            :alt="$t('projects_section.diagram_alt', { title: project.title[locale] })"
            class="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl bg-white p-4"
          />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, nextTick, onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/AppIcon.vue'

defineProps({
    project: {
        type: Object,
        required: true,
    },
})

const { locale } = useI18n()
const lightboxOpen = ref(false)
const closeButton = ref(null)
// The element that opened the dialog gets the focus back when it closes
let opener = null

async function openLightbox() {
    opener = document.activeElement
    lightboxOpen.value = true
    document.body.style.overflow = 'hidden'
    await nextTick()
    closeButton.value?.focus()
}

function closeLightbox() {
    lightboxOpen.value = false
    document.body.style.overflow = ''
    opener?.focus()
    opener = null
}

function onKeydown(e) {
    if (!lightboxOpen.value) return
    if (e.key === 'Escape') closeLightbox()
    // The close button is the only control in the dialog, so the focus stays on it
    if (e.key === 'Tab') {
        e.preventDefault()
        closeButton.value?.focus()
    }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => {
    window.removeEventListener('keydown', onKeydown)
    document.body.style.overflow = ''
})
</script>

<style scoped>
.lightbox-enter-active,
.lightbox-leave-active {
    transition: opacity 0.25s ease;
}
.lightbox-enter-from,
.lightbox-leave-to {
    opacity: 0;
}
</style>
