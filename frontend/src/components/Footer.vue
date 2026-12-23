<template>
  <footer class="border-t border-gray-200 py-10">
    <div class="section-container">
      <div class="relative flex items-center justify-center">

        <nav :aria-label="$t('footer.aria_social')">
          <ul class="flex items-center gap-3" role="list">
            <li>
              <a
                :href="profile.github"
                target="_blank"
                rel="noopener noreferrer"
                class="p-2.5 rounded-lg text-gray-500 hover:text-gray-900 transition-colors duration-200"
                :aria-label="$t('footer.aria_github')"
              >
                <AppIcon name="github" class="w-5 h-5" />
              </a>
            </li>
            <li>
              <a
                :href="profile.linkedin"
                target="_blank"
                rel="noopener noreferrer"
                class="p-2.5 rounded-lg text-gray-500 hover:text-gray-900 transition-colors duration-200"
                :aria-label="$t('footer.aria_linkedin')"
              >
                <AppIcon name="linkedin" class="w-5 h-5" />
              </a>
            </li>
            <li>
              <a
                :href="profile.email"
                class="p-2.5 rounded-lg text-gray-500 hover:text-gray-900 transition-colors duration-200"
                :aria-label="$t('footer.aria_email')"
              >
                <AppIcon name="mail" class="w-5 h-5" />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </footer>
</template>

<script setup>
import AppIcon from '@/components/AppIcon.vue'
import { profile } from '@/data/profile.js'
</script>
