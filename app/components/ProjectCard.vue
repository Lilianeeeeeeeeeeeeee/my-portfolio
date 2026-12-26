<script setup>
// One project from app/data/projects.js
defineProps({ project: Object })
</script>

<template>
  <article class="group card rounded-card border border-rule bg-surface p-3 xl:p-4">
    <!-- The logo, centered on its own background colour -->
    <div class="flex aspect-16/10 items-center justify-center rounded-input xl:rounded-tile" :class="project.background">
      <img v-bind="project.logo" loading="lazy" class="w-auto transition-[scale] duration-250 ease-out motion-safe:group-hover:scale-105 motion-safe:group-has-focus-visible:scale-105" :class="project.logoSize">
    </div>

    <div class="flex flex-col items-start gap-3 px-2 pb-2 pt-4 text-secondary xl:px-3 xl:pb-3 xl:pt-5">
      <ul class="flex flex-wrap gap-1.5">
        <li v-for="tag in project.tags" :key="tag" class="rounded-pill border border-rule bg-page px-3 py-1.5 text-small">
          {{ tag }}
        </li>
      </ul>

      <h3 class="font-serif text-h3 text-primary">{{ project.title }}</h3>
      <p class="text-small">{{ project.role }}</p>
      <p>{{ project.text }}</p>

      <!-- Opens in a new tab. "noopener noreferrer" stops the new page from controlling or tracking this one. -->
      <!-- "card-link" stretches it over the whole card. -->
      <a
        :href="project.link"
        target="_blank"
        rel="noopener noreferrer"
        class="card-link flex items-center gap-1.5 font-ui text-ui text-link"
      >
        <span class="card-line">Live site</span>
        <span class="sr-only">of {{ project.title }} (opens in a new tab)</span>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="arrow size-3.5">
          <path d="M4.667 11.333 11.333 4.667M11.333 10.667V4.667H5.333" stroke-width="1.333" />
        </svg>
      </a>
    </div>
  </article>
</template>
