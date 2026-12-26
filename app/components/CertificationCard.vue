<script setup>
// One certificate from app/data/certifications.js
defineProps({ certification: Object })
</script>

<template>
  <article class="rounded-card border border-rule bg-surface p-4">
    <!-- The Sololearn logo, centered on white in light and dark mode -->
    <div class="relative flex aspect-4/3 items-center justify-center rounded-tile bg-[#FFFFFF]">
      <img src="/images/sololearn.svg" alt="Sololearn logo" width="134" height="134" loading="lazy" class="h-[42%] w-auto">

      <!-- Round seal on the bottom right corner (decoration) -->
      <div
        aria-hidden="true"
        class="absolute -bottom-1 right-4 flex size-12 items-center justify-center rounded-pill ring-4 ring-surface bg-accent text-on-accent xl:size-14"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="size-6 shrink-0 xl:size-7">
          <circle cx="12" cy="9" r="5.5" />
          <path d="M8.5 13.5 7 21l5-2.7 5 2.7-1.5-7.5M9.8 9l1.6 1.6 2.9-3" />
        </svg>
      </div>
    </div>

    <div class="flex flex-col items-start gap-3.5 px-3 pb-3 pt-5">
      <h3 class="font-serif text-h3">{{ certification.title }}</h3>
      <p class="text-small text-secondary">{{ certification.issuer }} · {{ certification.date }}</p>

      <!-- Opens in a new tab. The extra padding makes it easier to tap. The negative margin keeps the layout the same. -->
      <a
        :href="certification.link"
        target="_blank"
        rel="noopener noreferrer"
        class="group press -my-3.5 flex items-center gap-1.5 py-3.5 font-ui text-ui text-link hover:text-primary focus-visible:text-primary"
      >
        <span class="underline decoration-1 group-hover:decoration-2 group-focus-visible:decoration-2">Verify</span>
        <span class="sr-only">{{ certification.title }} (opens in a new tab)</span>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="arrow size-3.5">
          <path d="M4.667 11.333 11.333 4.667M11.333 10.667V4.667H5.333" stroke-width="1.333" />
        </svg>
      </a>
    </div>
  </article>
</template>
