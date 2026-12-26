<script setup>
// One project from app/data/projects.js
defineProps({ project: Object })
</script>

<template>
  <article class="rounded-card border border-rule bg-surface p-3 xl:p-4">
    <!-- The logo, centered on its own background colour -->
    <div class="flex aspect-16/10 items-center justify-center rounded-input xl:rounded-tile" :class="project.background">
      <img v-bind="project.logo" loading="lazy" class="w-auto" :class="project.logoSize">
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
      <!-- The extra padding makes the link easier to tap. The negative margin keeps the layout the same. -->
      <a
        :href="project.link"
        target="_blank"
        rel="noopener noreferrer"
        class="group press -my-3.5 flex items-center gap-1.5 py-3.5 font-ui text-ui text-link hover:text-primary focus-visible:text-primary"
      >
        <span class="underline decoration-1 group-hover:decoration-2 group-focus-visible:decoration-2">Live site</span>
        <span class="sr-only">of {{ project.title }} (opens in a new tab)</span>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="arrow size-3.5">
          <path d="M4.667 11.333 11.333 4.667M11.333 10.667V4.667H5.333" stroke-width="1.333" />
        </svg>
      </a>
    </div>
  </article>
</template>
