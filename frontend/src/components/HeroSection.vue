<template>
  <!--
    The height has a limit on purpose. Google renders the page in a very tall
    window: with a plain 100vh the text was so low that its screenshot was blank.
  -->
  <section
    id="hero"
    class="relative min-h-[min(100vh,60rem)] lg:min-h-[min(100vh,75rem)] flex items-center justify-center overflow-hidden"
    :aria-label="$t('hero.aria_section')"
  >
    <div class="absolute inset-0 pointer-events-none" aria-hidden="true">
      <div class="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-gray-200/50 blur-3xl animate-float" />
      <div class="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-gray-100/60 blur-3xl animate-float" />
      <div
        class="absolute inset-0 opacity-[0.04] bg-[radial-gradient(circle,#ccc_1px,transparent_1px)] bg-[size:40px_40px]"
      />
    </div>

    <div class="section-container relative z-10 text-center py-32">

      <h1
        class="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black text-gray-900 leading-none mb-6 tracking-tight"
      >
        {{ $t('hero.greeting') }}
        <br />
        <span class="text-gradient">{{ profile.name }}</span>
      </h1>

      <p
        class="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto mb-12 leading-relaxed"
      >
        {{ $t('hero.bio') }}
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
        <button class="btn-primary" @click="scrollToProjects">
          <AppIcon name="arrow" class="w-5 h-5" />
          {{ $t('hero.cta') }}
        </button>
      </div>

      <div class="flex flex-wrap items-center justify-center gap-3 mt-6">
        <a
          :href="profile.github"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-secondary text-sm py-2 px-4"
        >
          <AppIcon name="github" class="w-4 h-4" />
          GitHub
        </a>
        <a
          :href="profile.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-secondary text-sm py-2 px-4"
        >
          <AppIcon name="linkedin" class="w-4 h-4" />
          LinkedIn
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import AppIcon from '@/components/AppIcon.vue'
import { profile } from '@/data/profile.js'

const scrollToProjects = () => document.getElementById('projects')?.scrollIntoView()
</script>
